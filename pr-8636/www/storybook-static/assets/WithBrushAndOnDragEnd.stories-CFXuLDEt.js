import{R as t}from"./iframe-DzGq_DUr.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D0SO8wn-.js";import{B as p}from"./BarChart-B8xnBVbg.js";import{X as l}from"./XAxis-DF8-4Vg5.js";import{Y as h}from"./YAxis-ubeD7QrW.js";import{B as x}from"./Brush-D1wbV3xX.js";import{B as c}from"./Bar-CL-jVDBx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIviZX7W.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bck64nYe.js";import"./index-BsBYsmoT.js";import"./index-GsOOv5F7.js";import"./RechartsWrapper-Ce8_1rUF.js";import"./axisSelectors-0MwBcBSj.js";import"./polarAxisSelectors-CJ2j7UUg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D3oux8su.js";import"./index-B788UiK1.js";import"./renderedTicksSlice-BN7vor1p.js";import"./index-DipBnGfM.js";import"./fillDefinitions-DjR9qchy.js";import"./CartesianChart-Y3FLkjMh.js";import"./chartDataContext-D1JH_n6K.js";import"./CategoricalChart-DAJ9dhot.js";import"./CartesianAxis-Bq_06ov0.js";import"./tags-1ets24TJ.js";import"./Layer-CDn-xHBY.js";import"./Text-DjVHvhK4.js";import"./ZIndexLayer-Bl4d7DWe.js";import"./Label-DXeT-eqt.js";import"./types-BJ7ltILu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C_NhFzPC.js";import"./Rectangle-CfPGZBBY.js";import"./useAnimationId-ii_Rf6Nq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BGrMazsM.js";import"./tooltipContext-pNexg8xQ.js";import"./ErrorBarContext-D3RDTtB0.js";import"./activeStyles-CLOM7r5U.js";import"./SetGraphicalItem-LVqpeago.js";import"./getZIndexFromUnknown-_RC6M3fS.js";import"./useEffectiveDataKey-DUMFOcy8.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
