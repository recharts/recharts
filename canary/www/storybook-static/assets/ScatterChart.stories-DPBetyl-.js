import{R as t}from"./iframe-_oN8qlaB.js";import{g as c}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-UigJpQsu.js";import{R as g}from"./zIndexSlice-LAgLZdiR.js";import{X as S}from"./XAxis-ChzXB6tm.js";import{Y as h}from"./YAxis-CpMl2luH.js";import{S as A}from"./Scatter-CvNI30T1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DT2oHoSx.js";import"./resolveDefaultProps-DocPyE7Q.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CLEpDDXY.js";import"./redux-toolkit.esm-CwZe3eP1.js";import"./index-b23Wh1EV.js";import"./index-0gpxMmIP.js";import"./polarAxisSelectors-BPAvvJzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cr7xkzwZ.js";import"./index-CW_ENX0d.js";import"./renderedTicksSlice-B3Zxu1sT.js";import"./index-BVSr5jNx.js";import"./fillDefinitions-DkeiImhb.js";import"./CartesianChart-CJOENLQc.js";import"./chartDataContext-HwIfxLnI.js";import"./CategoricalChart-BT2t0eFf.js";import"./CartesianAxis-DyB1Prdt.js";import"./tags-1ets24TJ.js";import"./Layer-CIBOJv0k.js";import"./Text-CakVWRzC.js";import"./ZIndexLayer-CY1z7_7O.js";import"./Label-BVTTU7QA.js";import"./types-DFuaj5TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DgLzIJCz.js";import"./tooltipContext-DtgSkDMw.js";import"./Curve-BhaN-skt.js";import"./step-DH6x52OP.js";import"./path-BBMZd4YL.js";import"./Symbols-Bvjy6RRl.js";import"./symbol-JpOCX-wa.js";import"./ActiveShapeUtils-DarHKRA6.js";import"./ErrorBarContext-KHQ1W4ZS.js";import"./activeStyles-BSYtPPK3.js";import"./useAnimationId-DjQ-Y_M9.js";import"./SetGraphicalItem-CGbnwWOp.js";import"./useEffectiveDataKey-G-UwKv1Q.js";const dt={argTypes:m,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(m),data:d,margin:{top:0,right:0,bottom:0,left:0}}},gt=["API"];var o,e,a;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
