import{R as t}from"./iframe-C6bib6iR.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BUDz7m2f.js";import{B as p}from"./BarChart-BEBINYr5.js";import{X as l}from"./XAxis-DhMeNbtD.js";import{Y as h}from"./YAxis-DW32jGzv.js";import{B as x}from"./Brush-BhdS9T1l.js";import{B as c}from"./Bar-C3CcpiPu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-lOtACm-c.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BE-Nx4jR.js";import"./index-C17quOFm.js";import"./index-dA2KoviY.js";import"./RechartsWrapper-BcEH1IKH.js";import"./axisSelectors-Cr5_xkvi.js";import"./polarAxisSelectors-BvfYfZkZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-OAub5fTd.js";import"./index-BlTwU4dy.js";import"./renderedTicksSlice-CxpZ1O1X.js";import"./index-Dv4FZQFI.js";import"./fillDefinitions-BQiXExEN.js";import"./CartesianChart-BATr-Cbp.js";import"./chartDataContext-CIc7dPdH.js";import"./CategoricalChart-C8MuSSBj.js";import"./CartesianAxis-GteiAJvb.js";import"./tags-1ets24TJ.js";import"./Layer-DprsjWbu.js";import"./Text-4e9EJsPR.js";import"./ZIndexLayer-BexQtvJw.js";import"./Label-ByYHnMYd.js";import"./types-PpyAiVTt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-F9jntvb3.js";import"./Rectangle-gjmmZ0hg.js";import"./useAnimationId-CUIL3QB3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DENnJQFI.js";import"./tooltipContext-hvMG6Hsq.js";import"./ErrorBarContext-0aHWCT98.js";import"./activeStyles-BvN9IPaW.js";import"./SetGraphicalItem-C8FQ2_cv.js";import"./getZIndexFromUnknown-q5OxCTpV.js";import"./useEffectiveDataKey-CJKLwxlQ.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
