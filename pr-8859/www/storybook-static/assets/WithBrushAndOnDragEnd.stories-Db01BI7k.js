import{R as t}from"./iframe-DY0cab1n.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-u6wS7RoV.js";import{B as p}from"./BarChart-Bm7dpGAI.js";import{X as l}from"./XAxis-l3egJzT5.js";import{Y as h}from"./YAxis-BP-NEMMh.js";import{B as x}from"./Brush-tDOI4KmY.js";import{B as c}from"./Bar-BE2hmteV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxsggmJ9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-dKkD9Z5R.js";import"./index-DOFGIufZ.js";import"./index-3hk24qS7.js";import"./RechartsWrapper-CAIaUiJ6.js";import"./axisSelectors-BlqDqP4K.js";import"./viewport-BD9dW03t.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DJvkqKrB.js";import"./index-R6Nxc9Ds.js";import"./renderedTicksSlice-D-RW7Qgb.js";import"./index-C2_wYHP0.js";import"./fillDefinitions-lGOyA7Ua.js";import"./CartesianChart-7dLs5XKn.js";import"./chartDataContext-BhIvk1Uz.js";import"./CategoricalChart-CVjvgKoX.js";import"./CartesianAxis-BV3e1D9D.js";import"./tags-1ets24TJ.js";import"./Layer-CsDevnM-.js";import"./Text-DY_PIRYT.js";import"./ZIndexLayer-Cg8C5_HA.js";import"./Label-B6d5tSz2.js";import"./types-DiEhtpIb.js";import"./getTicks-BwDyCP0h.js";import"./zoomAnimationRegistry-B4s5ATPV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B4iKC0SC.js";import"./Rectangle-CY53MLcV.js";import"./useAnimationId-CBmBcdVN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CYihIWyy.js";import"./tooltipContext-CT16sEEQ.js";import"./ErrorBarContext-noxEElCD.js";import"./activeRowSelectors-C5SnDeQZ.js";import"./activeStyles-CgwPzNcT.js";import"./SetGraphicalItem-BXB5q6wi.js";import"./getZIndexFromUnknown-Dif43hqs.js";import"./useEffectiveDataKey-lgH-Pndi.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
