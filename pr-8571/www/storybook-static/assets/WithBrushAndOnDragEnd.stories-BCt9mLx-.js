import{R as t}from"./iframe-SOmUiS_4.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BoyOteJG.js";import{B as p}from"./BarChart-Cz376HOp.js";import{X as l}from"./XAxis-BL4ni-Eg.js";import{Y as h}from"./YAxis-C7l6zKhX.js";import{B as x}from"./Brush-67e6mON-.js";import{B as c}from"./Bar-z4M2EfK9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gFlQTkNy.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ds4wsl0w.js";import"./index-DetEJWCz.js";import"./index-BPx-Vy7G.js";import"./RechartsWrapper-DxnFAvVf.js";import"./axisSelectors-CGGrnvMa.js";import"./polarAxisSelectors-CopwLb-N.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cym-5_Gb.js";import"./index-FuBW7uLg.js";import"./renderedTicksSlice-Dn4KgAOW.js";import"./index-CM7OXALZ.js";import"./fillDefinitions-pWzq3syx.js";import"./CartesianChart-ubI02mge.js";import"./chartDataContext-tmGKq8EH.js";import"./CategoricalChart-DoewSmnD.js";import"./CartesianAxis-BIhtQs-6.js";import"./tags-1ets24TJ.js";import"./Layer-BKWUMVlc.js";import"./Text-DjMren6O.js";import"./ZIndexLayer-Cu3ZyPxF.js";import"./Label-B3_vIMp5.js";import"./types-XYJ6NqPi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Crwrn9Ud.js";import"./Rectangle-CGQthFEV.js";import"./useAnimationId-Du-su0ej.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DF6NooOx.js";import"./tooltipContext-DQy_Bw2D.js";import"./ErrorBarContext-DdYEpfmg.js";import"./activeStyles-CXbHAgQl.js";import"./SetGraphicalItem-D88lw2-7.js";import"./getZIndexFromUnknown-VFun9Pf0.js";import"./useEffectiveDataKey-BosvItZ-.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
