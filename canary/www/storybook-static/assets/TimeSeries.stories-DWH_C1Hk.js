import{R as e}from"./iframe-CAXHLAnR.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DzR4dUHn.js";import{R as h}from"./zIndexSlice-MJi458UF.js";import{C as g}from"./ComposedChart-DZ1vbe9C.js";import{L as x}from"./Line-CUhVYrXG.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-BxGTwNzG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeeDkjTw.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DNQHELfX.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-DhGvsB6V.js";import"./index-BavGT3tO.js";import"./index-CzklEebF.js";import"./Layer-C2pGoH1E.js";import"./Text-C2IaCBDk.js";import"./ZIndexLayer-DLGez4wj.js";import"./Label-OIR7H3cA.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Brz1_Wtm.js";import"./types-IXvhTxbk.js";import"./getTicks-Di59i6-O.js";import"./zoomAnimationRegistry-CeJPIjrG.js";import"./renderedTicksSlice-2x1vLsg8.js";import"./index-DTB358v6.js";import"./index-Vwc1S0ww.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-DCSXtLVW.js";import"./RechartsWrapper-C9WTjUsq.js";import"./index-b9AlV5AV.js";import"./fillDefinitions-CdA5GSSD.js";import"./CartesianChart-BpPt5egd.js";import"./chartDataContext-CJQO9LKg.js";import"./CategoricalChart-CC0x8QhB.js";import"./once-Cymp7K-m.js";import"./Curve-B1Ncs7nQ.js";import"./step-CzS52J2q.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CTKUVdI3.js";import"./dataEntryStyles-BFNkFS5z.js";import"./ActivePoints-CBeZPoQd.js";import"./Dot-CCO5tm9r.js";import"./Symbols-CUsC7u_O.js";import"./symbol-BbGE7LWY.js";import"./activeStyles-C_XZtyyM.js";import"./ErrorBarContext-DKoOGZ91.js";import"./SetGraphicalItem-D9UKuU_A.js";import"./useIsDotOffScreen-CcqQBvvO.js";import"./ActiveShapeUtils-BvV1ywGn.js";import"./useEffectiveDataKey-DYBicL4V.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B_JZ84Nn.js";import"./Rectangle-DhhHGiLD.js";import"./util-Dxo8gN5i.js";import"./Sector-CFJ2onLy.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
