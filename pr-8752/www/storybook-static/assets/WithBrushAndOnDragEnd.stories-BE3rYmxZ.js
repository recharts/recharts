import{R as t}from"./iframe-B8K5TGVf.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dm1PeB5d.js";import{B as p}from"./BarChart-uq607ng8.js";import{X as l}from"./XAxis-CyeagMgm.js";import{Y as h}from"./YAxis-Bxzcfkfu.js";import{B as x}from"./Brush-lrgz1itq.js";import{B as c}from"./Bar-Dsjwpg3L.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqpmiFMQ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DTLU8d0l.js";import"./index-DztpEJVw.js";import"./index--5X5Mk3I.js";import"./RechartsWrapper-dyBN5JRx.js";import"./axisSelectors-yGGsPPjv.js";import"./polarAxisSelectors-RdKZ2bgV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bs_lzA0t.js";import"./index-C7B7t0Od.js";import"./renderedTicksSlice-Co3MEcFE.js";import"./index-CZyOGYEs.js";import"./fillDefinitions-CqjkL4pE.js";import"./CartesianChart-DSi_uy9A.js";import"./chartDataContext-CHkvAPdG.js";import"./CategoricalChart-CDio158j.js";import"./CartesianAxis-Bu8WXyIv.js";import"./tags-1ets24TJ.js";import"./Layer-Dtyy9AVe.js";import"./Text-BY3GIKpc.js";import"./ZIndexLayer-Dlp8wsDm.js";import"./Label-B0iI_K9M.js";import"./types-RFBL23gm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DyEfE3cN.js";import"./Rectangle-B-QpKlRD.js";import"./useAnimationId-CZHFF4Hh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bn67IvqX.js";import"./tooltipContext-DOm5rFTm.js";import"./ErrorBarContext-D3_l09ZS.js";import"./activeStyles-DWNI9Wv_.js";import"./SetGraphicalItem-DtPRIfzU.js";import"./getZIndexFromUnknown-BWFBeAG1.js";import"./useEffectiveDataKey-k9gzKMYx.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
