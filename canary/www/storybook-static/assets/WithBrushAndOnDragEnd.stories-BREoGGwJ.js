import{R as t}from"./iframe-BthJJtMy.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DuSzC55-.js";import{B as p}from"./BarChart-CGJHyqB_.js";import{X as l}from"./XAxis-D2GHjuBf.js";import{Y as h}from"./YAxis-gX6yrFLo.js";import{B as x}from"./Brush-uepq8GAo.js";import{B as c}from"./Bar-BsJ9tTQ7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDR7hVnD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-zaIatNPm.js";import"./index-DdQqCLDf.js";import"./index-cBtFJDmf.js";import"./RechartsWrapper-CwtoOEQw.js";import"./axisSelectors-D3Jak8_3.js";import"./polarAxisSelectors-DMaZFOS9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BMBwCCuu.js";import"./index-D2WGxqzL.js";import"./index-BJ0i3tu6.js";import"./renderedTicksSlice-_S0M9Blt.js";import"./index-CqRnu5if.js";import"./fillDefinitions-DXNHL-kL.js";import"./CartesianChart-93tj7HfB.js";import"./chartDataContext-EWg6049N.js";import"./CategoricalChart-BzCPgZiD.js";import"./CartesianAxis-ClGC_kWO.js";import"./Layer-DGSZXcBi.js";import"./Text-C0_peqyI.js";import"./ZIndexLayer-DKAOaPHG.js";import"./Label-BB6tQ8QD.js";import"./types-DtoYKPT3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-CuHjdOvE.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dg77FM7F.js";import"./useAnimationId-DFDtHr-t.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-gu2jr2_U.js";import"./tooltipContext-BmnBJlDa.js";import"./ErrorBarContext-D_1OtZZ8.js";import"./activeStyles-zzV9HTJz.js";import"./SetGraphicalItem-BS_Qt6oA.js";import"./getZIndexFromUnknown-DtYSaAgl.js";import"./useEffectiveDataKey-C1sQD_FN.js";import"./omit-Di0tAmV9.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
