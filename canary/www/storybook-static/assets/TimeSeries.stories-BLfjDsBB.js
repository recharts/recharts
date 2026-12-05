import{R as e}from"./iframe-Bzy1R4Mh.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BXDQCwlg.js";import{R as h}from"./zIndexSlice-C4QPC27d.js";import{C as g}from"./ComposedChart-BYS_Ykja.js";import{L as x}from"./Line-Dgfq2-tp.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-D3o20Fs7.js";import{T as V}from"./Tooltip-CXQuPLlk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOpdEupb.js";import"./get-cmkoey9f.js";import"./CartesianAxis-CoBcgkgU.js";import"./Layer-BpmlSBDD.js";import"./Text-BMTq53UQ.js";import"./ZIndexLayer-wz74Nf0i.js";import"./index-CHYKbdsd.js";import"./index-DmsG4qNt.js";import"./Label-kKpb4Fte.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CV12QELh.js";import"./redux-toolkit.esm-DEiypeKc.js";import"./types-W-9cEL2s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLrW7pAj.js";import"./index-DFOT62MM.js";import"./index-WDYe1ndX.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-DG2-qV7n.js";import"./RechartsWrapper-CbUFGcji.js";import"./index-CUOTM-ni.js";import"./fillDefinitions-CHIurma4.js";import"./CartesianChart-C2EVcsr3.js";import"./chartDataContext-BK_ClWNx.js";import"./CategoricalChart-Bxy3FbCY.js";import"./getRadiusAndStrokeWidthFromDot-CVnF6rC3.js";import"./Curve-Dw2nU5fn.js";import"./step-CNJ65p-f.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BpxSHT1o.js";import"./dataEntryStyles-CtrsEq_1.js";import"./ActivePoints-DBe1kSjD.js";import"./Dot-CymwkyqV.js";import"./activeStyles-DrXJZYoa.js";import"./useAnimationId-DPO7VrZV.js";import"./Symbols-CB_9kVvH.js";import"./symbol-CGVXWr22.js";import"./ErrorBarContext-Ceegd3QO.js";import"./SetGraphicalItem-ccTuiv5e.js";import"./ActiveShapeUtils-BtJkpRZv.js";import"./useEffectiveDataKey-BkgpALG7.js";import"./getUniqPayload-YDu0XlnK.js";import"./uniqBy-doXxN27J.js";import"./iteratee-D-4cmkow.js";import"./isArguments-D_mRQkS-.js";import"./Cross-go01LItL.js";import"./Rectangle-Bk4SPnGN.js";import"./util-Dxo8gN5i.js";import"./Sector-DxB0YGT-.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
