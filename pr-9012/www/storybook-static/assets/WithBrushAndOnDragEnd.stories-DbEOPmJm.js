import{R as t}from"./iframe-z-N5FoTh.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C01ufXbS.js";import{B as p}from"./BarChart-CXAWP_07.js";import{X as l}from"./XAxis-Cq2fogIG.js";import{Y as h}from"./YAxis-DIyuiFSD.js";import{B as x}from"./Brush-CxXzobES.js";import{B as c}from"./Bar-CbhnBP15.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cxar2PrJ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C2bbwy96.js";import"./index-uluSU5qz.js";import"./index-xznGYiZW.js";import"./RechartsWrapper-BMOsw3sA.js";import"./axisSelectors-Bcy7yY99.js";import"./viewport-CJxG_eJ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D7S2SSTY.js";import"./index-daAmCX3d.js";import"./renderedTicksSlice-Db6KQLyb.js";import"./index-MlA4Cygu.js";import"./fillDefinitions-lvOx3vCk.js";import"./CartesianChart-rDCX1P23.js";import"./chartDataContext-DijUh24x.js";import"./CategoricalChart-iXtuf1N1.js";import"./CartesianAxis-D9PeAp4D.js";import"./tags-1ets24TJ.js";import"./Layer-CIpNfUEi.js";import"./Text-QVoGuFaE.js";import"./ZIndexLayer-BO0QbjDj.js";import"./Label-D0imgaHU.js";import"./types-Cj_bNAEi.js";import"./getTicks-Cl8N3B9a.js";import"./zoomAnimationRegistry-BOsEYKF_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-D45gqrcY.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BzgRpWJx.js";import"./Rectangle-BP1uudaI.js";import"./useAnimationId-C5dYQlM4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMrd_lC8.js";import"./tooltipContext-CjJRIq4G.js";import"./ErrorBarContext-DysfarXS.js";import"./activeRowSelectors-DbTYm4nf.js";import"./activeStyles-B6VM__F-.js";import"./SetGraphicalItem-DlkcxE41.js";import"./useEffectiveDataKey-XdPiB0hJ.js";import"./combineBarPosition-CyQiCsc_.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
