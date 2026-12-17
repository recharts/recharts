import{R as t}from"./iframe-C_ZUne4V.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-ByAxs1Yb.js";import{B as p}from"./BarChart-gzEd6nqo.js";import{X as l}from"./XAxis-KYJyRJ9V.js";import{Y as h}from"./YAxis-COvp4J-4.js";import{B as x}from"./Brush-CbRZVTVb.js";import{B as c}from"./Bar-CDmAA0x2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRFHphrT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVtzO5Sm.js";import"./index-a0zwYhLC.js";import"./index--p-T6IM2.js";import"./RechartsWrapper-C7Q7BuWb.js";import"./axisSelectors-CNgyiH1g.js";import"./polarAxisSelectors-BRku_jks.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CocGB4Zy.js";import"./index-COJ8zEZY.js";import"./renderedTicksSlice-BHG_3LuD.js";import"./index-CDhpWuVq.js";import"./fillDefinitions-qnoIK05q.js";import"./CartesianChart-D8Cu5wcr.js";import"./chartDataContext-BP29Nc8l.js";import"./CategoricalChart-XpZF_hg5.js";import"./CartesianAxis-dXL7UU3D.js";import"./tags-1ets24TJ.js";import"./Layer-qUe5c4Pw.js";import"./Text-DGJQ_Huo.js";import"./ZIndexLayer-BB9Eb-qs.js";import"./Label-DABxAoYM.js";import"./types-C8emQewL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-JN573F-v.js";import"./Rectangle-Z4o8xtHg.js";import"./useAnimationId-8B_SvI0K.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C6Hg8XVC.js";import"./tooltipContext-Cp7J_7ix.js";import"./ErrorBarContext-DsVssA69.js";import"./activeStyles-9gEEK7mz.js";import"./SetGraphicalItem-DMQfeoRH.js";import"./getZIndexFromUnknown-BmIdX_Ns.js";import"./useEffectiveDataKey-BAw5iZDT.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
