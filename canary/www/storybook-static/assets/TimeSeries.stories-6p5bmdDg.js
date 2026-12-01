import{R as e}from"./iframe-BANK8_VG.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DGRapR7y.js";import{R as h}from"./zIndexSlice-BL0SIUUE.js";import{C as g}from"./ComposedChart-BZjD7uud.js";import{L as x}from"./Line-j-OJn65R.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-NNrKGlGH.js";import{T as V}from"./Tooltip-tLhDaVhQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSaM5RST.js";import"./get-CjriyByo.js";import"./CartesianAxis-CufkTY1s.js";import"./Layer-JwOGh63f.js";import"./Text-gtNBju10.js";import"./ZIndexLayer-DFrzAyKZ.js";import"./index-BCpK-ST5.js";import"./index-BlmxtBPO.js";import"./Label-DBuQXTOa.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Gouo88zg.js";import"./redux-toolkit.esm-BPn_YTcJ.js";import"./types-DmdIKPBn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BpJT8-CD.js";import"./index-MuZ7UtNE.js";import"./index-f3nQZEHo.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-ClqYSklM.js";import"./RechartsWrapper-TzUeiNjP.js";import"./index-XGz9L9Td.js";import"./fillDefinitions-DivtCVOF.js";import"./CartesianChart-DySQJodI.js";import"./chartDataContext-ouIGtyQJ.js";import"./CategoricalChart-BiO8mAgu.js";import"./getRadiusAndStrokeWidthFromDot-De21Aw8u.js";import"./Curve-CeEn0U3n.js";import"./step-CAyB_Pnm.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dto1JkmS.js";import"./dataEntryStyles-q4AYdUlo.js";import"./ActivePoints-DkBKmOLw.js";import"./Dot-Bh3Lyy9C.js";import"./activeStyles-C5gIEGSy.js";import"./useAnimationId-BRP8Jpjz.js";import"./Symbols-Dt0DsGqb.js";import"./symbol-CioYL77S.js";import"./ErrorBarContext-CGCWNw4E.js";import"./SetGraphicalItem-mXfcFmfW.js";import"./ActiveShapeUtils-hJjfS1Cd.js";import"./useEffectiveDataKey-sXZr6kVB.js";import"./getUniqPayload-DOid3lrR.js";import"./uniqBy-DBAuRDWy.js";import"./iteratee-BryMdsRr.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Ct8hZAiE.js";import"./Rectangle-DrLoFEpG.js";import"./util-Dxo8gN5i.js";import"./Sector-9afiwtMl.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
