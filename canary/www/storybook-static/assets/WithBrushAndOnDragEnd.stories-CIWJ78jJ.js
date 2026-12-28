import{R as t}from"./iframe-B_rbGq3-.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DQ7pVdRR.js";import{B as p}from"./BarChart-CwbpXbdW.js";import{X as l}from"./XAxis-BB1o0prI.js";import{Y as h}from"./YAxis-CDEYZxhu.js";import{B as x}from"./Brush-Cbjd4tYA.js";import{B as c}from"./Bar-DUl9kfZT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bcmz-gMC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dt29j-0S.js";import"./index-Cyst5W9O.js";import"./index-DewLIGi5.js";import"./RechartsWrapper-CoC42r7C.js";import"./axisSelectors-DftMuDbh.js";import"./viewport-CGWN-1g_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-6TS4DFW2.js";import"./index-4ccL3uxv.js";import"./renderedTicksSlice-Ct7Yi_2k.js";import"./index-Dkjdih4y.js";import"./fillDefinitions-NXzVAMYj.js";import"./CartesianChart-DB7qV3_1.js";import"./chartDataContext-CdoLWt57.js";import"./CategoricalChart-D71g1yVg.js";import"./CartesianAxis-BxDRCudw.js";import"./tags-1ets24TJ.js";import"./Layer-Dze7eeYU.js";import"./Text-D1yI8Muj.js";import"./ZIndexLayer-Cj92Vshx.js";import"./Label-D8M7JZUc.js";import"./types-D6OpPsGY.js";import"./getTicks-BoiYSWqk.js";import"./zoomAnimationRegistry-CCAWZE6T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DgJGgeyD.js";import"./Rectangle-TYoyWM90.js";import"./useAnimationId-Dk6wJ2gI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-3GiNVE48.js";import"./tooltipContext-CXObvala.js";import"./ErrorBarContext-Dm7Zrhli.js";import"./activeRowSelectors-Dq9SMD84.js";import"./activeStyles-CQ84n4Xu.js";import"./SetGraphicalItem-D7wzO_R7.js";import"./getZIndexFromUnknown-BVFvQqlW.js";import"./useEffectiveDataKey-CdxDd6Ql.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
