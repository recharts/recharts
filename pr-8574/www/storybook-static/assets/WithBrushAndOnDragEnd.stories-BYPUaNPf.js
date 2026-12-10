import{R as t}from"./iframe-w9uUcoNk.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-UMGhMU1y.js";import{B as p}from"./BarChart-B8HcQdhb.js";import{X as l}from"./XAxis-DrqBYEFb.js";import{Y as h}from"./YAxis-3Bp_p2j-.js";import{B as x}from"./Brush-wbLcgweS.js";import{B as c}from"./Bar-DxOPY8Ru.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BO6DRmFD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm--0GDSADe.js";import"./index-B4KylwHn.js";import"./index-DRTo_VhI.js";import"./RechartsWrapper-I8DBOn1k.js";import"./axisSelectors-CrWcjGnA.js";import"./polarAxisSelectors-CCbDytFC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY7fEEMt.js";import"./index-DOCQc40c.js";import"./renderedTicksSlice-B_N4tGjj.js";import"./index-CzvtJJxi.js";import"./fillDefinitions-CZ-PqotW.js";import"./CartesianChart-DdhGzr2z.js";import"./chartDataContext-BlBgw-tK.js";import"./CategoricalChart-DFq0i0FX.js";import"./CartesianAxis-i5K-rFLi.js";import"./tags-1ets24TJ.js";import"./Layer-CWCH9YSe.js";import"./Text-DY3fR77E.js";import"./ZIndexLayer-Cf9xMtBD.js";import"./Label-OnY-iEki.js";import"./types-5fzqhFQ4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-maROXGfp.js";import"./Rectangle-4itR3b8w.js";import"./useAnimationId-AW786eAu.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BsTYqOFc.js";import"./tooltipContext-B0PWyFdh.js";import"./ErrorBarContext-DxvRMKO7.js";import"./activeStyles-DyUPmDkI.js";import"./SetGraphicalItem-BMQyT1Sl.js";import"./getZIndexFromUnknown-FJI_D0ja.js";import"./useEffectiveDataKey-UdvR7d2R.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
