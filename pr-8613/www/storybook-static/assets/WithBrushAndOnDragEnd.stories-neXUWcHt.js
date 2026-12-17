import{R as t}from"./iframe-907sNDU3.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DTE8LQG9.js";import{B as p}from"./BarChart-BJH8vAKQ.js";import{X as l}from"./XAxis-CTiE_ZSR.js";import{Y as h}from"./YAxis-Btq3stgF.js";import{B as x}from"./Brush-ChFmzDp9.js";import{B as c}from"./Bar-PqVsCNR_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQb9KGf3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sp_fJ8Ch.js";import"./index-BlWQy6yo.js";import"./index-CZU1cPyU.js";import"./RechartsWrapper-aictW2A6.js";import"./axisSelectors-4tlX4jnB.js";import"./polarAxisSelectors-D3I2qHH8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DriHLeXy.js";import"./index-Cjw6Hrwz.js";import"./renderedTicksSlice-lkVVqiio.js";import"./index-V8yZtY5H.js";import"./fillDefinitions-DAC8CP0o.js";import"./CartesianChart-D5he_Zwi.js";import"./chartDataContext-CmnNcfq0.js";import"./CategoricalChart-DYhRUe23.js";import"./CartesianAxis-BivoNhED.js";import"./tags-1ets24TJ.js";import"./Layer-DfzB-Kw2.js";import"./Text-CnNhVp3y.js";import"./ZIndexLayer-CZq6WDEc.js";import"./Label-9CNaZkAj.js";import"./types-DsI446lN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BKPioIpT.js";import"./Rectangle-S1VtU6V4.js";import"./useAnimationId-DFAIO_wb.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C1IId3bt.js";import"./tooltipContext-CZnRs8Hv.js";import"./ErrorBarContext-BTw0jOXC.js";import"./activeStyles-2pGNI3-Q.js";import"./SetGraphicalItem-CLALsfBx.js";import"./getZIndexFromUnknown-DzvXy7Cl.js";import"./useEffectiveDataKey-Df9Y4xW6.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
