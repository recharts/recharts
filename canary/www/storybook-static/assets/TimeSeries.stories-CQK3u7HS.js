import{R as e}from"./iframe-DiYKDWsa.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Bzu6Ttp6.js";import{R as h}from"./zIndexSlice-CPNsF5uL.js";import{C as g}from"./ComposedChart-Iel4vY3b.js";import{L as x}from"./Line-DqsupVpS.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-ja6fzKQE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-bxjqET.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-D1oHYV-o.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-B6_b5OLD.js";import"./index-DXLijPjX.js";import"./index-CrLpR6VL.js";import"./Layer-BUoLrl7M.js";import"./Text-B5bZl3xM.js";import"./ZIndexLayer-D3gK84VN.js";import"./Label-Ba7k4_NQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-rJXIdn4O.js";import"./types-BiZ7AU0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-zyC3cLOb.js";import"./index-Z74IntVz.js";import"./index-BiYQhqPj.js";import"./axisSelectors-CGH60tX3.js";import"./RechartsWrapper-Hxcm92As.js";import"./index-gSgK5ZEw.js";import"./fillDefinitions-B24oltNW.js";import"./CartesianChart-BXZCnTYp.js";import"./chartDataContext-CNhBvr5P.js";import"./CategoricalChart-HUaxEgfV.js";import"./useIsDotOffScreen-Dm9JVCIa.js";import"./dataEntryStyles-Dfar-6Qn.js";import"./Curve-Dz8vUehM.js";import"./step-BoIpFJzU.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CwT-r0dI.js";import"./ActivePoints-BX4V5QfK.js";import"./Dot-C__6zPsY.js";import"./Symbols-DUe2krQt.js";import"./symbol-egHDLnx0.js";import"./activeStyles-CI1XEyuv.js";import"./ErrorBarContext-C33fL2Gb.js";import"./SetGraphicalItem-7wuEt-4n.js";import"./ActiveShapeUtils-BJYmbgSV.js";import"./useEffectiveDataKey-BRgcldWM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-ByBi95Wf.js";import"./Rectangle-DWgeBfac.js";import"./util-Dxo8gN5i.js";import"./Sector-D-IWC2UK.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
