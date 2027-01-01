import{R as t}from"./iframe-BHLxsErv.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DuDl7J_K.js";import{B as p}from"./BarChart-DFBxKuib.js";import{X as l}from"./XAxis-DEjSL58n.js";import{Y as h}from"./YAxis-D-hbpE9o.js";import{B as x}from"./Brush-CsL8YOnd.js";import{B as c}from"./Bar-BKZhpdep.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9_D9oSG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CtwsjVi9.js";import"./index-BjsgDy_G.js";import"./index-D7JqYC0Q.js";import"./RechartsWrapper-DCysvE-S.js";import"./axisSelectors-C11jLlUn.js";import"./viewport-BVg74C6H.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C---9BIn.js";import"./index-BdlNd7s7.js";import"./renderedTicksSlice-BW21iHxV.js";import"./index-BOQmqhVE.js";import"./fillDefinitions-DN6vvyj6.js";import"./CartesianChart-Dy49GS_Z.js";import"./chartDataContext-CwSwdA2l.js";import"./CategoricalChart-rpCNmgFu.js";import"./CartesianAxis-D8nBq3x0.js";import"./tags-1ets24TJ.js";import"./Layer-hnLUSUm6.js";import"./Text-uakaZCNy.js";import"./ZIndexLayer-R7LIoUs5.js";import"./Label-B_JJDc6x.js";import"./types-CkIphJwW.js";import"./getTicks-D_KEvp6M.js";import"./zoomAnimationRegistry-eQsvJYuJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-BzZniv31.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-sfY_t1NW.js";import"./Rectangle-KHE_tjWQ.js";import"./useAnimationId-aE4OO7Af.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CaHnkh7P.js";import"./tooltipContext-VA6aVkwh.js";import"./ErrorBarContext-C-RldK80.js";import"./activeRowSelectors-4IyBIg4D.js";import"./activeStyles-KUjTZ6J0.js";import"./SetGraphicalItem-Ct-_mR2V.js";import"./useEffectiveDataKey-6EC-OI0a.js";import"./combineBarPosition-DFPnuR2m.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
