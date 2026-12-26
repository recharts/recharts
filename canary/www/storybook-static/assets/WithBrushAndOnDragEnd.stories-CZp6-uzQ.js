import{R as t}from"./iframe-BgDnY-4U.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CNsB_bQ2.js";import{B as p}from"./BarChart-BXLteC_p.js";import{X as l}from"./XAxis-vdbyRxt7.js";import{Y as h}from"./YAxis-CzvmV4u_.js";import{B as x}from"./Brush-CIFwKtVm.js";import{B as c}from"./Bar-DXzfWNTi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bt_rqRNe.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DSTn5yfj.js";import"./index-BFblmrJA.js";import"./index-dTGWfDUg.js";import"./RechartsWrapper-r32EpNI5.js";import"./axisSelectors-CiBQHqH8.js";import"./polarAxisSelectors-Dgvd0dNr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B0S4dPM4.js";import"./index-y4Ce3nEj.js";import"./renderedTicksSlice-CChtkaNs.js";import"./index-DjowfuhF.js";import"./fillDefinitions-CqJfMZvl.js";import"./CartesianChart-CIyMvx6g.js";import"./chartDataContext-BRD_E9V8.js";import"./CategoricalChart-C9ZTB9uw.js";import"./CartesianAxis-Da0r4sSG.js";import"./tags-1ets24TJ.js";import"./Layer-Cj0A-cyg.js";import"./Text-B7azt9FA.js";import"./ZIndexLayer-CAwjoRZG.js";import"./Label-BXw6EKy4.js";import"./types-CeR6UTdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-BnHfTbqA.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-U993qWWt.js";import"./Rectangle-Dn-gR98H.js";import"./useAnimationId-DB0L03wD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMOAQp0g.js";import"./tooltipContext-BOgBpmkm.js";import"./ErrorBarContext-D0ka25g1.js";import"./activeRowSelectors-C6V5UMU8.js";import"./activeStyles-J62vMZ_Z.js";import"./SetGraphicalItem-eJ-0L7eC.js";import"./getZIndexFromUnknown-zEXbPsEs.js";import"./useEffectiveDataKey-BQeHO61N.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
