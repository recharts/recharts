import{R as t}from"./iframe-l25xA_-Q.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DJs9DZNb.js";import{B as p}from"./BarChart-CKkJkfaC.js";import{X as l}from"./XAxis-BgFpB8C_.js";import{Y as h}from"./YAxis-CgJAv6An.js";import{B as x}from"./Brush-BMnVMA_a.js";import{B as c}from"./Bar-Cru5cB0a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9ppjGXT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B-ty8LzY.js";import"./index-B63a9zC6.js";import"./index-Dkz29XxM.js";import"./RechartsWrapper-RLsDUIUB.js";import"./axisSelectors-BdX5h_6K.js";import"./polarAxisSelectors-CRl2OgMo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D_VKHUi1.js";import"./index-CdaL8ncn.js";import"./renderedTicksSlice-1SMqkP4B.js";import"./index-BrmzQ4Qj.js";import"./fillDefinitions-BMX_xVYv.js";import"./CartesianChart-D71nIOnh.js";import"./chartDataContext-DysbXwxM.js";import"./CategoricalChart-BKySSQmv.js";import"./CartesianAxis-BTl06NAI.js";import"./tags-1ets24TJ.js";import"./Layer-BTKKQllw.js";import"./Text-B7Zh-jnW.js";import"./ZIndexLayer-Brg8baS6.js";import"./Label-B2JfdqQ4.js";import"./types-DGciVoIG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D-IcUvbx.js";import"./Rectangle-IkXxJMq_.js";import"./useAnimationId-C9cVYVIX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CkepyH_t.js";import"./tooltipContext-DFXknVFm.js";import"./ErrorBarContext-qkfxyG9y.js";import"./activeStyles-CCbPGDhH.js";import"./SetGraphicalItem-BZEiu7l3.js";import"./getZIndexFromUnknown-vMc1khQp.js";import"./useEffectiveDataKey-DSz1yUNk.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
