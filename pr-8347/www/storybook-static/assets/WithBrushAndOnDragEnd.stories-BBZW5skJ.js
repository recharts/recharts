import{R as t}from"./iframe-J-4ClwUK.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CwQiaR1h.js";import{B as p}from"./BarChart-CZVNO8tk.js";import{X as l}from"./XAxis-B7bGP9Fi.js";import{Y as h}from"./YAxis-pz4IXaY3.js";import{B as x}from"./Brush-CJJNWXJ5.js";import{B as c}from"./Bar-DVj_WErt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHoOmbHV.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CiCnDurc.js";import"./index-CbKDgKtz.js";import"./index-BFuodRwZ.js";import"./RechartsWrapper-ClKPYD9d.js";import"./axisSelectors-rqmL79Ja.js";import"./polarAxisSelectors-BRhxoweP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DnGYl3-d.js";import"./index-DMuN7CeT.js";import"./index-nZGcz6aJ.js";import"./renderedTicksSlice-DYsXI6TU.js";import"./index-Mp1ixcps.js";import"./fillDefinitions-DittcQS6.js";import"./CartesianChart-BNl7-oj0.js";import"./chartDataContext-4D53O55z.js";import"./CategoricalChart-Beg5OUx2.js";import"./CartesianAxis-LS60JqxQ.js";import"./Layer-DF09xhci.js";import"./Text-DFqO7OcH.js";import"./ZIndexLayer-BV1Nibj0.js";import"./Label-CUC5p2EF.js";import"./types-BKREQDDY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-COt1_hxB.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DNYoX_AW.js";import"./useAnimationId-tnbpkSUI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-u4IpRhOO.js";import"./tooltipContext-D0g3AXTG.js";import"./ErrorBarContext-DUdysckz.js";import"./activeStyles-Blu-GUwl.js";import"./SetGraphicalItem-BqTmdPxr.js";import"./getZIndexFromUnknown-D_Stslgp.js";import"./useEffectiveDataKey-4cKohzl0.js";import"./omit-Bk9GtW5y.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
