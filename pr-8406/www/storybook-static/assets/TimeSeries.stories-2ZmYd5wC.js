import{R as e}from"./iframe-Bckm5bSq.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-ByQQOZqU.js";import{R as h}from"./zIndexSlice-Dc5JtI-c.js";import{C as g}from"./ComposedChart-9E2WPKHy.js";import{L as x}from"./Line-DcZhpnOt.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-BvBwnoAm.js";import{T as V}from"./Tooltip-m3teqYpQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CGI_cmml.js";import"./get-cmkoey9f.js";import"./CartesianAxis-BUUiV1vm.js";import"./Layer-DVeIVx2x.js";import"./Text-DcckGGFG.js";import"./ZIndexLayer-Ce0BzuUL.js";import"./index-Cjrycft9.js";import"./index-DBP3cwFb.js";import"./Label-BET-qtSR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C9Jrsgsn.js";import"./redux-toolkit.esm-99cO2mLl.js";import"./types-CB5aRVN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-HVGeZEO5.js";import"./index-pJuYo8T5.js";import"./index-CDbvXbZO.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-dvWK1XrU.js";import"./RechartsWrapper-TzGSj_9B.js";import"./index-wwkARlKu.js";import"./fillDefinitions-BEzn8evV.js";import"./CartesianChart-goz5FU2o.js";import"./chartDataContext-BUT4mBJw.js";import"./CategoricalChart-BylKW6yB.js";import"./getRadiusAndStrokeWidthFromDot-BhVSMjcX.js";import"./Curve-HX9ilKik.js";import"./step-KZYahSzj.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BPSXg9xx.js";import"./dataEntryStyles-BvYCFRPB.js";import"./ActivePoints-D5-nL6ix.js";import"./Dot-YcBP5Mat.js";import"./activeStyles-k8EIJGbI.js";import"./useAnimationId-DpAyyOhG.js";import"./Symbols-CXzRiPRq.js";import"./symbol-IDoegTkk.js";import"./ErrorBarContext-Bck9rqac.js";import"./SetGraphicalItem-CUP2FA63.js";import"./ActiveShapeUtils-DruZJ-Tb.js";import"./useEffectiveDataKey-C4v9YVms.js";import"./getUniqPayload-DEJFGpDN.js";import"./uniqBy-BWUW9bou.js";import"./iteratee-CuTkQ5LD.js";import"./isArguments-D_mRQkS-.js";import"./Cross-tJuCCTNK.js";import"./Rectangle-BfhyAUT4.js";import"./util-Dxo8gN5i.js";import"./Sector-CtM2f3zz.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
