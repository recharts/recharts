import{R as t}from"./iframe-DEas6fpS.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-MWESn9F9.js";import{B as p}from"./BarChart-tIS1Rah6.js";import{X as l}from"./XAxis-xQGCAZMi.js";import{Y as h}from"./YAxis-CpP_0VCQ.js";import{B as x}from"./Brush-B716uKft.js";import{B as c}from"./Bar-BYX3-kZb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-F8NpnDfT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CLvJL74a.js";import"./index-BLOJjINQ.js";import"./index-CRUbp58Y.js";import"./RechartsWrapper-JMLvsWU7.js";import"./axisSelectors-NbZ0EkNE.js";import"./polarAxisSelectors-BgFespJI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6GwJ24H.js";import"./index-8YEN9l83.js";import"./renderedTicksSlice-DEEW7Ay9.js";import"./index-BcSQZI0w.js";import"./fillDefinitions-DtE_sLjz.js";import"./CartesianChart-Bj8A3B_5.js";import"./chartDataContext-DXdFnmu9.js";import"./CategoricalChart-DOA4oiwv.js";import"./CartesianAxis-BiopOSfW.js";import"./tags-1ets24TJ.js";import"./Layer-CSqO-U2P.js";import"./Text-BeNLb5cx.js";import"./ZIndexLayer-ndpfW6su.js";import"./Label-CH3KyuvF.js";import"./types-BYe0rVIi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-E0swztJE.js";import"./Rectangle-DcGf56_K.js";import"./useAnimationId-BAJiujkJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BA4f5oTZ.js";import"./tooltipContext-sZt6ttyl.js";import"./ErrorBarContext-OQb7SVK3.js";import"./activeStyles-yW4FInR4.js";import"./SetGraphicalItem-BLCQsxdG.js";import"./getZIndexFromUnknown-DReKbN-M.js";import"./useEffectiveDataKey-9KXZzITw.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
