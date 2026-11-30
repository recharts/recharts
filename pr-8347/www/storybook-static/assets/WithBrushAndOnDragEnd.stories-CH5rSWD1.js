import{R as t}from"./iframe-DCEFe9RD.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BTJnuKlh.js";import{B as p}from"./BarChart-C6jIxRIe.js";import{X as l}from"./XAxis-Dh01aYO6.js";import{Y as h}from"./YAxis-i6QZatNN.js";import{B as x}from"./Brush-ByydI8vE.js";import{B as c}from"./Bar-lLP35vu-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCJCHL4U.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C2CGH8IU.js";import"./index-C1wvelz1.js";import"./index-aLo4InKV.js";import"./RechartsWrapper-Bx6m789_.js";import"./axisSelectors-ASFTPRoA.js";import"./polarAxisSelectors-B1VmFZi2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C46jlwvg.js";import"./index-Mq8agWn6.js";import"./index-CoBLRkhD.js";import"./renderedTicksSlice-D91fE4R5.js";import"./index-CqeH6OiF.js";import"./fillDefinitions-DLGVR6nu.js";import"./CartesianChart-D9GKGATX.js";import"./chartDataContext-DAWe3a3F.js";import"./CategoricalChart-JPwozMpJ.js";import"./CartesianAxis-r3vUqIgQ.js";import"./Layer-B8xs5iP8.js";import"./Text-JRGh9dBB.js";import"./ZIndexLayer-h_LpJE1w.js";import"./Label-2yaQ3wf-.js";import"./types-B_wT6B8A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-lOL7NVkJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BXz-FoHe.js";import"./useAnimationId-CIU2VcQU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DZCKH5FD.js";import"./tooltipContext-DtpQDrws.js";import"./ErrorBarContext-CZ9dHGO8.js";import"./activeStyles-DBmZ4PcW.js";import"./SetGraphicalItem-9--k9baN.js";import"./getZIndexFromUnknown-DbT3CFch.js";import"./useEffectiveDataKey-B-c66m59.js";import"./omit-CDzfth_j.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
