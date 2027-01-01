import{R as t}from"./iframe-BJZhRsyv.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C36yjPLH.js";import{B as p}from"./BarChart-LYHyFdaY.js";import{X as l}from"./XAxis-Ci-fO--U.js";import{Y as h}from"./YAxis-CxMrTe1N.js";import{B as x}from"./Brush-75EL1iyA.js";import{B as c}from"./Bar-BbFB8jmp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdQysUw-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CVlviJTJ.js";import"./index-B2VYQxGA.js";import"./index-DUgek9zJ.js";import"./RechartsWrapper-BfO54eN0.js";import"./axisSelectors-CJ9ekwVw.js";import"./viewport-D0uYmcel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D_rHVzk7.js";import"./index-CmWgBNAu.js";import"./renderedTicksSlice-D-CVZSFd.js";import"./index-CS5MT2bH.js";import"./fillDefinitions-Bd9iCntV.js";import"./CartesianChart-BjBr9hQD.js";import"./chartDataContext-DMvCyWgw.js";import"./CategoricalChart-DahoFsJL.js";import"./CartesianAxis-b49qkUUs.js";import"./tags-1ets24TJ.js";import"./Layer-CjPbiK0t.js";import"./Text-BxdeqI6U.js";import"./ZIndexLayer-CkUF7nW3.js";import"./Label-CrIJNSNW.js";import"./types-DsUcbWsm.js";import"./getTicks-Bw0pKRoe.js";import"./zoomAnimationRegistry-a6o5zbrv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-DzzLs-ib.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B7murptv.js";import"./Rectangle-BpvwCxkC.js";import"./useAnimationId-CY4FKmMP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CD0ahvdE.js";import"./tooltipContext-BPamgSxP.js";import"./ErrorBarContext-D9KKlgpL.js";import"./activeRowSelectors-L3eBvkxE.js";import"./activeStyles-CXQDFgPL.js";import"./SetGraphicalItem-B4qtj8f1.js";import"./useEffectiveDataKey-B0AzYyqH.js";import"./combineBarPosition-Bu38G4h2.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
