import{R as t}from"./iframe-CFL1Fk_k.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CKDljKzV.js";import{B as p}from"./BarChart-CYDXWFV_.js";import{X as l}from"./XAxis-C1xkCw7X.js";import{Y as h}from"./YAxis-Uz8-gB7r.js";import{B as x}from"./Brush-BigT_hl0.js";import{B as c}from"./Bar-DafXzJpM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pJMTNBpQ.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-D7zLpPx8.js";import"./index-umABQ3jW.js";import"./index-DYNevy27.js";import"./RechartsWrapper-hBUULpd3.js";import"./axisSelectors-EXuw7N60.js";import"./polarAxisSelectors-D8wCBJqu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-G5N0c8Eh.js";import"./index-DsV4D07u.js";import"./index-D5ZgDqdF.js";import"./renderedTicksSlice-DRmGFd_F.js";import"./index-CkQf8W9S.js";import"./fillDefinitions-CTBzd_r0.js";import"./CartesianChart-BuNe7cZ9.js";import"./chartDataContext-DgwAglyD.js";import"./CategoricalChart-Dbzz1PT7.js";import"./CartesianAxis-Brq-Yqlg.js";import"./Layer-B8X62ydZ.js";import"./Text-tFf-f9ZE.js";import"./ZIndexLayer-BGFxr7P5.js";import"./Label-BrSQqCox.js";import"./types-Dm5MiaO6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-Dx0Jw4_O.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cjl3szvk.js";import"./useAnimationId-C0oYzXNE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-FNrt3Wim.js";import"./tooltipContext-DYA7aefp.js";import"./ErrorBarContext-D28u5R7_.js";import"./activeStyles-BFjvthGj.js";import"./SetGraphicalItem-DeWBjRiH.js";import"./getZIndexFromUnknown-DGgFIiBI.js";import"./useEffectiveDataKey-CGEhBy_z.js";import"./omit-DjcvTS6C.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
