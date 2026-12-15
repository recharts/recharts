import{R as t}from"./iframe-COvHCc2O.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CGwjEtv_.js";import{B as p}from"./BarChart-BbpmFvGE.js";import{X as l}from"./XAxis-CyB2FqKv.js";import{Y as h}from"./YAxis-CWYAKWWV.js";import{B as x}from"./Brush-B4XlpGaT.js";import{B as c}from"./Bar-BRb0Ztyz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C11nWdAW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ci3mg4j7.js";import"./index-Le_vEhfW.js";import"./index-C9ctbiCR.js";import"./RechartsWrapper-CkxRprPD.js";import"./axisSelectors-DHSFPy4x.js";import"./polarAxisSelectors-CDUO1IaN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAl1ieAH.js";import"./index-CgHmQgLz.js";import"./renderedTicksSlice-BrXRBt02.js";import"./index-C11kW9z5.js";import"./fillDefinitions-DerFioMM.js";import"./CartesianChart-DfyTwsjJ.js";import"./chartDataContext-BxtHrCAN.js";import"./CategoricalChart-BQSpzubN.js";import"./CartesianAxis-Cz_2AWCN.js";import"./tags-1ets24TJ.js";import"./Layer-BhF1jnMq.js";import"./Text-gQ-ASo_x.js";import"./ZIndexLayer-Cm56qJDy.js";import"./Label-CeNdlwLb.js";import"./types-DTpymSEM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cc_I-tb-.js";import"./Rectangle-AuvNObVO.js";import"./useAnimationId-B4BJ9g9K.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-RDbIeMvZ.js";import"./tooltipContext-_r31EeLj.js";import"./ErrorBarContext-BsRAGUqL.js";import"./activeStyles-Su-J3YcR.js";import"./SetGraphicalItem-B7hLF6LH.js";import"./getZIndexFromUnknown-CBpJa8FZ.js";import"./useEffectiveDataKey-Cvqt_JPz.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
