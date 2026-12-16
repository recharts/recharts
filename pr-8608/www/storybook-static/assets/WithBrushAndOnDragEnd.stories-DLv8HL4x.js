import{R as t}from"./iframe-B-uF-wJx.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BEpRwGy4.js";import{B as p}from"./BarChart-Oy7pRR3o.js";import{X as l}from"./XAxis-Cu_Xva_M.js";import{Y as h}from"./YAxis-BtPoWC3U.js";import{B as x}from"./Brush-BUBOcFN8.js";import{B as c}from"./Bar-CqYWPR3G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Czughh5j.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BTnKKgoa.js";import"./index-BilgLi2K.js";import"./index-CLxsFS5W.js";import"./RechartsWrapper-DcXV51UA.js";import"./axisSelectors-R98-G32A.js";import"./polarAxisSelectors-BM37Ha8E.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY0Kt1Ei.js";import"./index-ClD3C6Me.js";import"./renderedTicksSlice-CRcD_9Kk.js";import"./index-BXP4hkV0.js";import"./fillDefinitions-DinXLPXi.js";import"./CartesianChart-DG_VhSij.js";import"./chartDataContext-BSMA2TOA.js";import"./CategoricalChart-D8GbXIGz.js";import"./CartesianAxis-BR8KsJ_m.js";import"./tags-1ets24TJ.js";import"./Layer-gwH-5kN2.js";import"./Text-Dm286XJw.js";import"./ZIndexLayer-D_65TuzC.js";import"./Label-2MAp4-QO.js";import"./types-BkQw3Fdx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BjyICNiQ.js";import"./Rectangle-D8BZZpz4.js";import"./useAnimationId-0L3ZWOVW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D0d5oSyD.js";import"./tooltipContext-Bq64JspU.js";import"./ErrorBarContext-D6C8IQDU.js";import"./activeStyles-m18c-ocS.js";import"./SetGraphicalItem-R4NfKKel.js";import"./getZIndexFromUnknown-Cp8UaQ-L.js";import"./useEffectiveDataKey-B5oGExmp.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
