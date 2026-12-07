import{R as e}from"./iframe-DV7-KJSx.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CWg10vwF.js";import{R as h}from"./zIndexSlice-BX-FNFKo.js";import{C as g}from"./ComposedChart-ualIQLuo.js";import{L as x}from"./Line-CApTR9wR.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dk7V-rFc.js";import{T as V}from"./Tooltip-S1EQ3zYh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9KwF8z6.js";import"./get-cmkoey9f.js";import"./CartesianAxis-DJMFNrOM.js";import"./Layer-WnYy3uL7.js";import"./Text-DE_W-Fa1.js";import"./ZIndexLayer-BHa7X-10.js";import"./index-plkk5vgN.js";import"./index-DhnASElW.js";import"./Label-B9gyEyJe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-rRjvEIYq.js";import"./redux-toolkit.esm-CTvN3wE2.js";import"./types-B40HeHlZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DNVUfpXw.js";import"./index-DtVVjHqx.js";import"./index-BOJpi634.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-D6iD5DXq.js";import"./RechartsWrapper-B_NxzQRx.js";import"./index-C7d3wQaH.js";import"./fillDefinitions-CKTX8Tg1.js";import"./CartesianChart-B-A2zarN.js";import"./chartDataContext-CWZz3HuY.js";import"./CategoricalChart-BS2Sd1SW.js";import"./getRadiusAndStrokeWidthFromDot-Dy_APaZE.js";import"./Curve-BTdYZY5e.js";import"./step-CFKiNRYt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-lC40LMy4.js";import"./dataEntryStyles-S7Caorka.js";import"./ActivePoints-JZYnSVcK.js";import"./Dot-BbTJ-Ckj.js";import"./activeStyles-C-aYWAFP.js";import"./useAnimationId-BJnVgzhV.js";import"./Symbols--PLDsx3C.js";import"./symbol-Clm1PgNH.js";import"./ErrorBarContext-D75ubHHR.js";import"./SetGraphicalItem-B50L_B__.js";import"./ActiveShapeUtils-BostS4sA.js";import"./useEffectiveDataKey-DNc5fRdV.js";import"./getUniqPayload-CoFXUqrN.js";import"./uniqBy-BLirxoNh.js";import"./iteratee-Db5Ik611.js";import"./isArguments-D_mRQkS-.js";import"./Cross-U9q7lmor.js";import"./Rectangle-DA1CxwdS.js";import"./util-Dxo8gN5i.js";import"./Sector-DVQcn0u9.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
