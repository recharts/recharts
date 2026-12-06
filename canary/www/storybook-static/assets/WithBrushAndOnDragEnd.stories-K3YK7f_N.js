import{R as t}from"./iframe-BV3uPq3Z.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DOGfxn9T.js";import{B as p}from"./BarChart-DyWOmrst.js";import{X as l}from"./XAxis-LupphGzb.js";import{Y as h}from"./YAxis-4L4OejKu.js";import{B as x}from"./Brush-BM8tTteE.js";import{B as c}from"./Bar-BZ1xTBn2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-1RM_cW0V.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-NLEvpZ5x.js";import"./index-Ch6ycLiO.js";import"./index-fewoIw0k.js";import"./RechartsWrapper-DdufEpzM.js";import"./axisSelectors-BlaCygCG.js";import"./polarAxisSelectors-DCU15e9B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BrHYtsGv.js";import"./index-D6OiTUF4.js";import"./index-BR_xgLs4.js";import"./renderedTicksSlice-DPJscTdZ.js";import"./index-q-WPP4U6.js";import"./fillDefinitions-DM11dGE_.js";import"./CartesianChart-DvW27bXR.js";import"./chartDataContext-DwguIrad.js";import"./CategoricalChart-BF4nUuRe.js";import"./CartesianAxis-BfZbT-m9.js";import"./Layer-v8FGsGER.js";import"./Text-CYeMfyDS.js";import"./ZIndexLayer-D6SPdl2O.js";import"./Label-Bcq65vzu.js";import"./types-NsiM-6Or.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BqnDYU2f.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BWr6kj36.js";import"./useAnimationId-fyBAxvoZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-rQVSMS5d.js";import"./tooltipContext-Dpl6JNLn.js";import"./ErrorBarContext-CooD7JqB.js";import"./activeStyles-BvqS5Nop.js";import"./SetGraphicalItem-brin6YPv.js";import"./getZIndexFromUnknown-xIsmJGX8.js";import"./useEffectiveDataKey-CL8f3Iug.js";import"./useZoomAwareAnimation-BWn6OreW.js";import"./omit-DVpXBQVg.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
