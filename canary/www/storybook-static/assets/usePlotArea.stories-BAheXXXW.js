import{R as t}from"./iframe-BXcSzLAx.js";import{x as a}from"./RechartsWrapper-CMhpovKc.js";import{R as p}from"./zIndexSlice-KMNx82eO.js";import{C as n}from"./ComposedChart-iw1IMdZY.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-vN4nGT4x.js";import{X as l}from"./XAxis-S9ghhAcd.js";import{Y as h}from"./YAxis-XjYeifD0.js";import{L as c}from"./Legend-C6HTKEfZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CIWc_sqg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CxZrvSMu.js";import"./redux-toolkit.esm-3FCYqWZV.js";import"./index-DtqvAoe0.js";import"./index-CFRSLR7B.js";import"./polarAxisSelectors-iIYYUGIV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9_QSRIS.js";import"./index-M4MO1_k2.js";import"./renderedTicksSlice-CitusNkc.js";import"./index-CuvqjH0y.js";import"./fillDefinitions-u0M9in2P.js";import"./CartesianChart-CpTwbQXX.js";import"./chartDataContext-BgsfNlWQ.js";import"./CategoricalChart-BWjB8xj2.js";import"./getRadiusAndStrokeWidthFromDot-KtMlclUp.js";import"./Layer-FnykxLRU.js";import"./Curve-CZ840USS.js";import"./types-vhLeJWxK.js";import"./step-CjClHh35.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DbBbv8xg.js";import"./dataEntryStyles-CwJNzHGc.js";import"./Label-47J30V5t.js";import"./Text-BnxBw_RV.js";import"./ZIndexLayer-DdFQjJNs.js";import"./ActivePoints-CS_Dj85s.js";import"./Dot-lrlteoaH.js";import"./activeStyles-DNpcMQ7V.js";import"./Symbols-mrTZezqZ.js";import"./symbol-BDAaJlsq.js";import"./ErrorBarContext-C-lk9DRY.js";import"./SetGraphicalItem-HrlZfT0o.js";import"./ActiveShapeUtils-DqR354C0.js";import"./useEffectiveDataKey-C8Z73Jpj.js";import"./CartesianAxis-nW3g4Afv.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
