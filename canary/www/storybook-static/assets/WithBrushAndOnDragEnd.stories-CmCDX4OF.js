import{R as t}from"./iframe-BANK8_VG.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BL0SIUUE.js";import{B as p}from"./BarChart-DUsp_nKO.js";import{X as l}from"./XAxis-DGRapR7y.js";import{Y as h}from"./YAxis-DPj4OCoc.js";import{B as x}from"./Brush-CfdGofte.js";import{B as c}from"./Bar-BV9AWbie.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSaM5RST.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BPn_YTcJ.js";import"./index-BCpK-ST5.js";import"./index-BlmxtBPO.js";import"./RechartsWrapper-TzUeiNjP.js";import"./axisSelectors-ClqYSklM.js";import"./polarAxisSelectors-Gouo88zg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-NNrKGlGH.js";import"./index-MuZ7UtNE.js";import"./index-f3nQZEHo.js";import"./renderedTicksSlice-BpJT8-CD.js";import"./index-XGz9L9Td.js";import"./fillDefinitions-DivtCVOF.js";import"./CartesianChart-DySQJodI.js";import"./chartDataContext-ouIGtyQJ.js";import"./CategoricalChart-BiO8mAgu.js";import"./CartesianAxis-CufkTY1s.js";import"./Layer-JwOGh63f.js";import"./Text-gtNBju10.js";import"./ZIndexLayer-DFrzAyKZ.js";import"./Label-DBuQXTOa.js";import"./types-DmdIKPBn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-q4AYdUlo.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DrLoFEpG.js";import"./useAnimationId-BRP8Jpjz.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-hJjfS1Cd.js";import"./tooltipContext-BzgaCZnq.js";import"./ErrorBarContext-CGCWNw4E.js";import"./activeStyles-C5gIEGSy.js";import"./SetGraphicalItem-mXfcFmfW.js";import"./getZIndexFromUnknown-CQkVOrjS.js";import"./useEffectiveDataKey-sXZr6kVB.js";import"./useZoomAwareAnimation-Dto1JkmS.js";import"./omit-Wdh8Bu_s.js";import"./isArguments-yB-y1yaH.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
