import{R as t}from"./iframe-CqPV2Tyq.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-O3QGWWMf.js";import{B as p}from"./BarChart-Dp8Aj3g2.js";import{X as l}from"./XAxis-B9cMhATV.js";import{Y as h}from"./YAxis-DfVeoy15.js";import{B as x}from"./Brush-DzQBmjsf.js";import{B as c}from"./Bar-BO624NC-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gjMdEily.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B3z6cWeT.js";import"./index-D_Q2XeCQ.js";import"./index-DE-ZQC7t.js";import"./RechartsWrapper-CNyzlz3h.js";import"./axisSelectors-Jhv_XqmM.js";import"./polarAxisSelectors-DxKhyATF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XB-vK-oZ.js";import"./index-CcF9kbm7.js";import"./renderedTicksSlice-ttIgFtmj.js";import"./index-CzyPUHf3.js";import"./fillDefinitions-DFHzZppa.js";import"./CartesianChart-DatPIPDQ.js";import"./chartDataContext-B_9Ff40A.js";import"./CategoricalChart-BJU9YpiL.js";import"./CartesianAxis-BDYL--XL.js";import"./tags-1ets24TJ.js";import"./Layer-UDvDtKpB.js";import"./Text-CCs1SfUo.js";import"./ZIndexLayer-Dmmu16FV.js";import"./Label-DKrW96wM.js";import"./types-D8BYeHTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CoNjy46n.js";import"./Rectangle-CXa-DRnL.js";import"./useAnimationId-C4slUqJ8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BviyHGCr.js";import"./tooltipContext-Ccb6RQOB.js";import"./ErrorBarContext-DdwFP5Ye.js";import"./activeStyles-CbvyKV33.js";import"./SetGraphicalItem-AEzuk5Ff.js";import"./getZIndexFromUnknown-BFyWDBJT.js";import"./useEffectiveDataKey-D4BpfoUQ.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
