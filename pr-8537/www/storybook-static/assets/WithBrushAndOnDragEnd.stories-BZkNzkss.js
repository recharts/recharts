import{R as t}from"./iframe-yFxndowK.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BBIWN-GI.js";import{B as p}from"./BarChart-BvwyfiSm.js";import{X as l}from"./XAxis-Bu-3v3cL.js";import{Y as h}from"./YAxis-CT_KQe7-.js";import{B as x}from"./Brush-DeFkTdvB.js";import{B as c}from"./Bar-tGEaLnDW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W3OMmxod.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-B7HtNu47.js";import"./index-DAPunmsO.js";import"./index-BLFldjyt.js";import"./RechartsWrapper-COlhSi04.js";import"./axisSelectors-4hDmUW9A.js";import"./polarAxisSelectors-DmfQnUKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DwKCI3nQ.js";import"./index-tBYA-U_2.js";import"./renderedTicksSlice-Cmb2WjEW.js";import"./index-2JF6q8ml.js";import"./fillDefinitions-Bu72MxTp.js";import"./CartesianChart-40N3rhwO.js";import"./chartDataContext-C0IICFYt.js";import"./CategoricalChart-Ba_3mGtM.js";import"./CartesianAxis-C4loAsQ6.js";import"./Layer-IjQ2Gg7z.js";import"./Text-CoXyO2pF.js";import"./ZIndexLayer-DLVFilzh.js";import"./Label-uHM-iDtn.js";import"./types-DfM4SGLD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./dataEntryStyles-BnmJifg4.js";import"./Rectangle-DbkJfeWK.js";import"./useAnimationId-CdBniuIs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dc8EXbfO.js";import"./tooltipContext-B0rAkf9M.js";import"./ErrorBarContext-CqT2yI1P.js";import"./activeStyles-DWrYPpWR.js";import"./SetGraphicalItem-CzbkjPEY.js";import"./getZIndexFromUnknown-VwH-Ko8p.js";import"./useEffectiveDataKey-D0X-dGIu.js";import"./omit-BuqbADgR.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
