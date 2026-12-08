import{R as t}from"./iframe-OnGNXNpF.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-upk2XjN2.js";import{B as p}from"./BarChart-nm65WW69.js";import{X as l}from"./XAxis-D0cP5PBB.js";import{Y as h}from"./YAxis-nEAsQ4J5.js";import{B as x}from"./Brush-B1EqrYwh.js";import{B as c}from"./Bar-DR7PhQ1Y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C6oxPH7I.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CDKLcMHP.js";import"./index-anwWy69S.js";import"./index-BMkiwq5D.js";import"./RechartsWrapper-cLd8lRxO.js";import"./axisSelectors-kWmzHYbs.js";import"./polarAxisSelectors-ph5HESAC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DW2Q9qIV.js";import"./index-C6_4ZuJ6.js";import"./renderedTicksSlice-ge2BRVMi.js";import"./index-Fiqb7I2J.js";import"./fillDefinitions-BSxqa574.js";import"./CartesianChart-C_l9rPsS.js";import"./chartDataContext-BcUK3_6S.js";import"./CategoricalChart-Dz02l8m5.js";import"./CartesianAxis-BKYWkhUB.js";import"./Layer-DvPOx4bo.js";import"./Text-CewVZyi-.js";import"./ZIndexLayer-D6pSLaUT.js";import"./Label-CSU88JvP.js";import"./types-C11mSzgp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./dataEntryStyles-Cb4Vch6c.js";import"./Rectangle-CF7WMIgy.js";import"./useAnimationId-DyVGMYGA.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-bnqNfNJQ.js";import"./tooltipContext-C2fjZ1I_.js";import"./ErrorBarContext-D1Cyx5De.js";import"./activeStyles-CvUjdjx4.js";import"./SetGraphicalItem-DklTBJsI.js";import"./getZIndexFromUnknown-CyxtLBY8.js";import"./useEffectiveDataKey-CBAo8wpW.js";import"./omit-CbSZfQrg.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
