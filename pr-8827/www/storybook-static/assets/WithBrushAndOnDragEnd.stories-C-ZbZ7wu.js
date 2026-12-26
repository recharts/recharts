import{R as t}from"./iframe-DmYo39JO.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D7syRru4.js";import{B as p}from"./BarChart-BRPFuIt0.js";import{X as l}from"./XAxis-QDIpI0jo.js";import{Y as h}from"./YAxis-CNmV5H4J.js";import{B as x}from"./Brush-DtgAOD6S.js";import{B as c}from"./Bar-BX1pbgxY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsypGlEG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-0ecgrPar.js";import"./index-B0RsrL33.js";import"./index-CmK3nMU-.js";import"./RechartsWrapper-D8yWmEQv.js";import"./axisSelectors-Dr4PZyqv.js";import"./polarAxisSelectors-CcZoeIfU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Cst1av9r.js";import"./index-be1_5ROi.js";import"./renderedTicksSlice-BvlTPc7F.js";import"./index--nTNRQhH.js";import"./fillDefinitions-CR7kGSJ3.js";import"./CartesianChart-DN-ZmFVq.js";import"./chartDataContext-Xe4uQK0T.js";import"./CategoricalChart-Cje0VtHW.js";import"./CartesianAxis-BGMfsM3f.js";import"./tags-1ets24TJ.js";import"./Layer-BmaQEn9w.js";import"./Text-2aEYWJLL.js";import"./ZIndexLayer-C0LXS0id.js";import"./Label-WjQJDw3l.js";import"./types-C9e7SkeD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-Cy6zrXMx.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-UuwguCF1.js";import"./Rectangle-DIA5QTIb.js";import"./useAnimationId-BrM7ORE5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BK1XwUN8.js";import"./tooltipContext-ZmHRkQ_s.js";import"./ErrorBarContext-CqbqEdXK.js";import"./activeStyles-_BUiwJNo.js";import"./SetGraphicalItem-B7r4SWHu.js";import"./getZIndexFromUnknown-CcnTGkOT.js";import"./useEffectiveDataKey-CGpmi_-N.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
