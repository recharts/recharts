import{R as t}from"./iframe-B_T8oiap.js";import{z as a}from"./RechartsWrapper-DqM8jpqb.js";import{R as p}from"./zIndexSlice-Cy51zyhH.js";import{C as n}from"./ComposedChart-DFQasZck.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DLeinRib.js";import{X as l}from"./XAxis-CI0scMAn.js";import{Y as h}from"./YAxis-BF7lj1V_.js";import{L as c}from"./Legend-mVtbqBqC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5JyEowAG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DtdxGdo6.js";import"./redux-toolkit.esm-BTn8A5Ow.js";import"./index-Ds1L3icu.js";import"./index-DSyMctSv.js";import"./polarAxisSelectors-BNFU40U4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQ2I9uWl.js";import"./index-BZqANZam.js";import"./renderedTicksSlice-4WQ_SjJJ.js";import"./index-DpEyy-uS.js";import"./fillDefinitions-9HCqSvbr.js";import"./CartesianChart-DKJsM8RO.js";import"./chartDataContext-irrMg7K6.js";import"./CategoricalChart-CjYPGDut.js";import"./once-Cymp7K-m.js";import"./Layer-Beb9BqRQ.js";import"./Curve-B5s91Vh3.js";import"./types-DRV8myEZ.js";import"./step-BmiPDFOy.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6XmN604.js";import"./dataEntryStyles-DTUFyOWQ.js";import"./Label-Dy4mTb6g.js";import"./Text-DpWcIPGL.js";import"./ZIndexLayer-DtTSTPym.js";import"./ActivePoints-Bz1b0uV4.js";import"./Dot-fKixnhvk.js";import"./Symbols-Ga-fGo6S.js";import"./symbol-DjzGOr6K.js";import"./activeStyles-Da8bm1yp.js";import"./ErrorBarContext-BkvMHWYA.js";import"./SetGraphicalItem-DjjVh0Lw.js";import"./useIsDotOffScreen-j97FCFZB.js";import"./ActiveShapeUtils-DrF1q3pd.js";import"./useEffectiveDataKey-BcGwRxK3.js";import"./CartesianAxis-C0mhQSHX.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},gt=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,gt as __namedExportsOrder,ct as default};
