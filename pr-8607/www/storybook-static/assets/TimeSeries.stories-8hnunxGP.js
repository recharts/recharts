import{R as e}from"./iframe-QX-bQRsU.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CqzKjEa9.js";import{R as h}from"./zIndexSlice-DEGv2dDo.js";import{C as g}from"./ComposedChart-DFniAMXk.js";import{L as x}from"./Line-3meFECOO.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Bw5WAhY2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-uHapTr83.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-C1ydxxop.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-CHCSlcbQ.js";import"./index-DsljJ1a8.js";import"./index-CHJp3GS-.js";import"./Layer-PG0n9F4U.js";import"./Text-3yCeb6WP.js";import"./ZIndexLayer-BLROuyEU.js";import"./Label-6akp9AwF.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-nw-DU_r8.js";import"./types-B4tkb_c1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BgUDZIn1.js";import"./index-XYgcbepz.js";import"./index-BlDslW80.js";import"./axisSelectors-CwCpZfMO.js";import"./RechartsWrapper-BxThTVOI.js";import"./index-Cni-jCcN.js";import"./fillDefinitions-DB49e9J3.js";import"./CartesianChart-DYrwJXPl.js";import"./chartDataContext-GGEwBszj.js";import"./CategoricalChart-9il-ZWIq.js";import"./getMaxDotSize-B4pJYeks.js";import"./dataEntryStyles-CkLM9C4Q.js";import"./Curve-PtRZAwqi.js";import"./step-BfYUg_Ub.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D9GnBv9l.js";import"./ActivePoints-ptprUIK7.js";import"./Dot-BhsrTl53.js";import"./Symbols-Bt0W_aga.js";import"./symbol-CDa_0UUA.js";import"./activeStyles-CLOKCw78.js";import"./ErrorBarContext-CZIKqM99.js";import"./SetGraphicalItem-CXoqBTFe.js";import"./ActiveShapeUtils-CDIa3G6s.js";import"./useEffectiveDataKey-CVP1cgNe.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bf_UMcab.js";import"./Rectangle-C10dcVnc.js";import"./util-Dxo8gN5i.js";import"./Sector-CgGsEfYP.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
