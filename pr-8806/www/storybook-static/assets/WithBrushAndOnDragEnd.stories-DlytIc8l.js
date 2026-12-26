import{R as t}from"./iframe-B5PIMhaO.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DG3QQYQ_.js";import{B as p}from"./BarChart-ZxjBogzs.js";import{X as l}from"./XAxis-BIuK5US-.js";import{Y as h}from"./YAxis-BEMLsYag.js";import{B as x}from"./Brush-FPy5RKOF.js";import{B as c}from"./Bar-C3J0eZ4U.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BvRQ5GC2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DS0RrPre.js";import"./index-CluwFTu_.js";import"./index-D9TBnxl1.js";import"./RechartsWrapper-BRUF3hpR.js";import"./axisSelectors-DozcqWHe.js";import"./viewport-BWZ6fjbP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-fSG8WKK1.js";import"./index-D836eFXJ.js";import"./renderedTicksSlice-cb_Ll5co.js";import"./index-Bal3-ZBs.js";import"./fillDefinitions-CY2ZwvAT.js";import"./CartesianChart-DLnkWsKM.js";import"./chartDataContext-BoV20NFA.js";import"./CategoricalChart-CGjmywrO.js";import"./CartesianAxis-oBNZ1iS_.js";import"./tags-1ets24TJ.js";import"./Layer-Dknfundc.js";import"./Text-wqU9-XbC.js";import"./ZIndexLayer-CdIHwnAB.js";import"./Label-Bm1FeSNs.js";import"./types-DqPeCamK.js";import"./getTicks-CbDZQY7T.js";import"./zoomAnimationRegistry-krozGg96.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D58zXSBU.js";import"./Rectangle-CP0-9zFo.js";import"./useAnimationId-ZKpYxT6V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bs8b6uGf.js";import"./tooltipContext-BijX9Ayl.js";import"./ErrorBarContext-Cx_lfvtT.js";import"./activeRowSelectors-CAd1bYVD.js";import"./activeStyles-DuFeQuBE.js";import"./SetGraphicalItem-BCQO-gqK.js";import"./getZIndexFromUnknown-C5YKyLiF.js";import"./useEffectiveDataKey-qinnSO25.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
