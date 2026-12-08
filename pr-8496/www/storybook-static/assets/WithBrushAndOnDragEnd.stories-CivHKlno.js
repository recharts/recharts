import{R as t}from"./iframe-C_6BDJOA.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DiLkWL0U.js";import{B as p}from"./BarChart-DPPxpYKn.js";import{X as l}from"./XAxis-gEzW0p60.js";import{Y as h}from"./YAxis-CrfnFu3K.js";import{B as x}from"./Brush-Bk_LpIZA.js";import{B as c}from"./Bar-ChW0VWSS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De88cT5C.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DCoCIxcG.js";import"./index-BTkRzgzL.js";import"./index-DNbLWeIT.js";import"./RechartsWrapper-CYM287mw.js";import"./axisSelectors-ZzaxnRG9.js";import"./polarAxisSelectors-CgEMcRpg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-COo-5mUm.js";import"./index-CJq-pEsS.js";import"./index-CGjq_sgr.js";import"./renderedTicksSlice-1dKL1LxD.js";import"./index-Dw6pRj_L.js";import"./fillDefinitions-JZCbMWbG.js";import"./CartesianChart-i7Ih79-y.js";import"./chartDataContext-C_d4Ue9W.js";import"./CategoricalChart-Ba61VNO_.js";import"./CartesianAxis-ZLZ0ToR4.js";import"./Layer-B0vt_DHR.js";import"./Text-BPlTzEdv.js";import"./ZIndexLayer-BZ9ItaCV.js";import"./Label-DrsLfH4m.js";import"./types-CldzI1so.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BvwWeU3f.js";import"./Rectangle-Dy5Me59q.js";import"./useAnimationId-Ba0--UMm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B5_sFJuT.js";import"./tooltipContext-DWLuGbz2.js";import"./ErrorBarContext-mbp79UiM.js";import"./activeStyles-DbGvNQUm.js";import"./SetGraphicalItem-BFLAM1ml.js";import"./getZIndexFromUnknown-CtApXPpf.js";import"./useEffectiveDataKey-BrdScKwN.js";import"./useZoomAwareAnimation-BXnmmtrF.js";import"./omit-CIBA9WxC.js";import"./isArguments-CajpvG9w.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
