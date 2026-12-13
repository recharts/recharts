import{R as t}from"./iframe-Cb7Mkq8W.js";import{g as c}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-DrVMiA-S.js";import{R as g}from"./zIndexSlice-CSdoaVBT.js";import{X as S}from"./XAxis-CV7Ry7OF.js";import{Y as h}from"./YAxis-DHDfeuvu.js";import{S as A}from"./Scatter-DeSRRS-T.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BNJd9SbC.js";import"./resolveDefaultProps-DQUJPKbh.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Ca3xpnbC.js";import"./redux-toolkit.esm-RzOBsbd6.js";import"./index-4ebFy11q.js";import"./index-Df8Cga2D.js";import"./polarAxisSelectors-Dj3lkON6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dl2r2U76.js";import"./index-CzXc9h0Q.js";import"./renderedTicksSlice-f4t3V7lb.js";import"./index-CqVTJMMM.js";import"./fillDefinitions-0_wYJQ-t.js";import"./CartesianChart-Dyz63vFW.js";import"./chartDataContext-BpP08VEj.js";import"./CategoricalChart-MzBhXYoN.js";import"./CartesianAxis-BXae1ZIK.js";import"./tags-1ets24TJ.js";import"./Layer-DYmH3SPx.js";import"./Text-BmZlxIld.js";import"./ZIndexLayer-BngsCIi7.js";import"./Label-CfSAUQrN.js";import"./types-BI3mHa-Q.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-2SxaZEI8.js";import"./activeStyles-m3BkcTfe.js";import"./useAnimationId-BYlZf0Xd.js";import"./Curve-DD9n-VC_.js";import"./step-Vzv9zZsc.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DsoFzgB2.js";import"./Symbols-q9xsgStS.js";import"./symbol-d2D90S5G.js";import"./ActiveShapeUtils-CIXaYPh1.js";import"./ErrorBarContext-BgRI_nYC.js";import"./SetGraphicalItem-DbB9wu3p.js";import"./useEffectiveDataKey-BeRiDmfQ.js";const dt={argTypes:m,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(m),data:d,margin:{top:0,right:0,bottom:0,left:0}}},gt=["API"];var o,e,a;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
