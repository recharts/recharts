import{R as t}from"./iframe-DpOk1uds.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DfFZSuZ3.js";import{B as p}from"./BarChart-ChfpBqK3.js";import{X as l}from"./XAxis-B4h1fUQb.js";import{Y as h}from"./YAxis-CHbjJZdP.js";import{B as x}from"./Brush-BKGGj0kp.js";import{B as c}from"./Bar-BmvrWLtl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPKLeAfk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DaKARlXo.js";import"./index-dchfph7W.js";import"./index-QJBFeUJA.js";import"./RechartsWrapper-Bg0lOnn9.js";import"./axisSelectors-CwjGIVdp.js";import"./polarAxisSelectors-C3pXNYe3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D8uuI8CH.js";import"./index-Dh9UWSjL.js";import"./renderedTicksSlice-BCXgF-Xm.js";import"./index-CkqLOhor.js";import"./fillDefinitions-Cw_ce5HI.js";import"./CartesianChart-uevzGr_y.js";import"./chartDataContext-BZW64Ujk.js";import"./CategoricalChart-VUpH8vDm.js";import"./CartesianAxis-DqFPhETo.js";import"./tags-1ets24TJ.js";import"./Layer-Bxtcgvwy.js";import"./Text-CPk6yvrQ.js";import"./ZIndexLayer-C2x6ttZZ.js";import"./Label-CFwP1wSj.js";import"./types-DWibARJ5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CCLQ4_ti.js";import"./Rectangle-CsnSZN8d.js";import"./useAnimationId-Dz-QwnEr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bplg8ghV.js";import"./tooltipContext-CjdUwxVh.js";import"./ErrorBarContext-ByqWTpmf.js";import"./activeStyles-DzrHxoPR.js";import"./SetGraphicalItem-YYwGglj9.js";import"./getZIndexFromUnknown-Dcm463UG.js";import"./useEffectiveDataKey-lsKNUhT4.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
