import{R as t}from"./iframe-b3c8XMiK.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DqdzlU5T.js";import{B as p}from"./BarChart-nGG5JGW4.js";import{X as l}from"./XAxis-Hr2Wlf_k.js";import{Y as h}from"./YAxis-BoBw0C8L.js";import{B as x}from"./Brush-DbwcFAi7.js";import{B as c}from"./Bar-VDwdBjyZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyuGKWBj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BYJPbco8.js";import"./index-NGkegpS8.js";import"./index-CYp_lvou.js";import"./RechartsWrapper-Cf3noB5M.js";import"./axisSelectors-BRgO3YR_.js";import"./viewport-BqJNacLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CyNuLLO6.js";import"./index-DvrCbR8Y.js";import"./renderedTicksSlice-BvBH3O9d.js";import"./index-Dsl9G0jq.js";import"./fillDefinitions-CZEHbT0u.js";import"./CartesianChart-4MvSQ8El.js";import"./chartDataContext-Cm78dVAo.js";import"./CategoricalChart-C22DGL23.js";import"./CartesianAxis-YBQaZJKr.js";import"./tags-1ets24TJ.js";import"./Layer-C3VZPYIO.js";import"./Text-DrakllfA.js";import"./ZIndexLayer-cIKW-WSg.js";import"./Label-3bc6Oc_9.js";import"./types-B3sod7lZ.js";import"./getTicks-DRkDubB9.js";import"./zoomAnimationRegistry-Jj4-I-0z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cqo59t8y.js";import"./Rectangle-BC9jsPZ2.js";import"./useAnimationId-DZEWFIWf.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DYTQSw2y.js";import"./tooltipContext-BnhoXdbR.js";import"./ErrorBarContext-WyeJqkv9.js";import"./activeRowSelectors-CCdhgw89.js";import"./activeStyles-DOIDaLfL.js";import"./SetGraphicalItem-B2HacDrs.js";import"./getZIndexFromUnknown-zuYBYXXv.js";import"./useEffectiveDataKey-BPvE9sCH.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
