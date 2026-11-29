import{R as t}from"./iframe-BKzJYq-W.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Bo2HlutJ.js";import{B as p}from"./BarChart-F-o7Z4qf.js";import{X as l}from"./XAxis-ClXglpUg.js";import{Y as h}from"./YAxis-CGcK6Uqy.js";import{B as x}from"./Brush-BGhVdJY_.js";import{B as c}from"./Bar-Cgnt8Jvx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMyMRju.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-yiTYEzfK.js";import"./index-D7HQxCHJ.js";import"./index-C7W1XrGO.js";import"./RechartsWrapper-BoOoUR1N.js";import"./axisSelectors-x0CyuCal.js";import"./polarAxisSelectors-7yx9JnvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DNmHDIPB.js";import"./index-5_1aJCaG.js";import"./index-By8azwus.js";import"./renderedTicksSlice-Csxlh0gh.js";import"./index-Dh4j0vFA.js";import"./fillDefinitions-DqvVngQI.js";import"./CartesianChart-DMI0DzFd.js";import"./chartDataContext-N59Z5MLt.js";import"./CategoricalChart-DrhCS5wr.js";import"./CartesianAxis-DAmhCyYu.js";import"./Layer-BNqmXayE.js";import"./Text-CoT8R03C.js";import"./ZIndexLayer-Coegzvj5.js";import"./Label-p7DKmrZY.js";import"./types-XdbnUFTu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-DmU12emx.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-54Nr-ctH.js";import"./useAnimationId-a5POhm6p.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-GEJkyR7D.js";import"./tooltipContext-D-sKB6uG.js";import"./ErrorBarContext-jN8iwbKI.js";import"./activeStyles-CPucStiH.js";import"./SetGraphicalItem-m30VPtuY.js";import"./getZIndexFromUnknown-Cq8K3Nnx.js";import"./useEffectiveDataKey-Dt60_L_z.js";import"./omit-DA4oMCxV.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
