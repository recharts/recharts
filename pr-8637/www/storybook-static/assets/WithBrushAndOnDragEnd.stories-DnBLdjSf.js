import{R as t}from"./iframe-By8qh7SO.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DYvehdKD.js";import{B as p}from"./BarChart-Bv27EFid.js";import{X as l}from"./XAxis-DZAssLIi.js";import{Y as h}from"./YAxis-DxBcd82g.js";import{B as x}from"./Brush-CIuD_6Wz.js";import{B as c}from"./Bar-DA5mCMY2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-r7glpV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DS5_RH6Z.js";import"./index-ClituBb1.js";import"./index-CDaF1yq8.js";import"./RechartsWrapper-8JRUcZyg.js";import"./axisSelectors-CLyUm9e_.js";import"./polarAxisSelectors-BRNAWC_f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-u_bsmvqB.js";import"./index-BfRBpH0q.js";import"./renderedTicksSlice-C273z-X2.js";import"./index-DZnZyv4Y.js";import"./fillDefinitions-CiWN9NlX.js";import"./CartesianChart-CglVpfIB.js";import"./chartDataContext-krev5TFL.js";import"./CategoricalChart-D2js4yPE.js";import"./CartesianAxis-C6uXpSOO.js";import"./tags-1ets24TJ.js";import"./Layer-UZpy6dgC.js";import"./Text-D4HAjz3F.js";import"./ZIndexLayer-D6r_EaQ4.js";import"./Label-D57gUSEZ.js";import"./types-Bht9R2B7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C2Od05qo.js";import"./Rectangle-5i3H5D3l.js";import"./useAnimationId-Did7KwJ3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BzamCSKz.js";import"./tooltipContext-DCqe3ZGl.js";import"./ErrorBarContext-Cg0GPlln.js";import"./activeStyles-Co4xid9S.js";import"./SetGraphicalItem-D9iXrNQj.js";import"./getZIndexFromUnknown-CJPbAN2R.js";import"./useEffectiveDataKey-BD_ET-sv.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
