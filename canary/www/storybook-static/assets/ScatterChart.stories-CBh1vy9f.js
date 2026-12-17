import{R as t}from"./iframe-CRI-s_VR.js";import{g as c}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-BEaSR22s.js";import{R as g}from"./zIndexSlice-CJzYzqLB.js";import{X as S}from"./XAxis-svif7B8f.js";import{Y as h}from"./YAxis-C0Z6Lieq.js";import{S as A}from"./Scatter-DdlCVwNg.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DY5dWwM1.js";import"./resolveDefaultProps-DBm1VC2l.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B6M5cAZT.js";import"./redux-toolkit.esm-BzQOVD1R.js";import"./index-DLAWzDzB.js";import"./index-zSOqWWK2.js";import"./polarAxisSelectors-CSY-T7HB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmJsjmjz.js";import"./index-BbybdsZK.js";import"./renderedTicksSlice-DdaMGCAN.js";import"./index-GMlzOelA.js";import"./fillDefinitions-ffn-gQpo.js";import"./CartesianChart-Bg4frQtm.js";import"./chartDataContext-DySLBeNR.js";import"./CategoricalChart-DbImi5Ml.js";import"./CartesianAxis-DigC5tO3.js";import"./tags-1ets24TJ.js";import"./Layer-CMrZgKdn.js";import"./Text-DjEFEp56.js";import"./ZIndexLayer-DRo4lx2e.js";import"./Label-t7W1aGp0.js";import"./types-Dvxlu7HY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CgoTqq9P.js";import"./activeStyles-SpEaJlaZ.js";import"./useAnimationId-uy-uN1ve.js";import"./Curve-ClZaq8Q9.js";import"./step-B9HuswIc.js";import"./path-BBMZd4YL.js";import"./tooltipContext-C0RRwKb0.js";import"./Symbols-BdClyXBc.js";import"./symbol-BYIkr6hg.js";import"./ActiveShapeUtils-hg8Z2hVZ.js";import"./ErrorBarContext-P0OD53YC.js";import"./SetGraphicalItem-Ct0JVK5M.js";import"./useEffectiveDataKey-Bjhswz_p.js";const dt={argTypes:m,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(m),data:d,margin:{top:0,right:0,bottom:0,left:0}}},gt=["API"];var o,e,a;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const {
      data,
      ...rest
    } = args;
    return <ResponsiveContainer width="100%" height={400}>
        <ScatterChart {...rest}>
          <XAxis dataKey="x" />
          <YAxis dataKey="y" />
          <Scatter data={data} />
        </ScatterChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(ScatterChartArgs),
    data: coordinateData,
    margin: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  }
}`,...(a=(e=r.parameters)==null?void 0:e.docs)==null?void 0:a.source}}};export{r as API,gt as __namedExportsOrder,dt as default};
