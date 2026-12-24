import{R as t}from"./iframe-BrwD7VL1.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dkz3RPra.js";import{B as p}from"./BarChart-BC9bOogU.js";import{X as l}from"./XAxis-TRmuG0in.js";import{Y as h}from"./YAxis-DQR5-Dbl.js";import{B as x}from"./Brush-D74lgUiy.js";import{B as c}from"./Bar-BjVL0pTy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyQuPILk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BpJZFBiT.js";import"./index-DIgbYwKr.js";import"./index-Bkqy16mo.js";import"./RechartsWrapper-DGJ02D2k.js";import"./axisSelectors-Cpa_5CxL.js";import"./polarAxisSelectors-BSYneAdR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-i0ek6Yyo.js";import"./index-CR6mh7lb.js";import"./renderedTicksSlice-D2ORdcs2.js";import"./index-Bc_IVlzG.js";import"./fillDefinitions-Cz8-52ry.js";import"./CartesianChart-BY6P6BiS.js";import"./chartDataContext-Cy89RyWe.js";import"./CategoricalChart-Ddt3TwNk.js";import"./CartesianAxis-CNOlGigt.js";import"./tags-1ets24TJ.js";import"./Layer-BkVkphAn.js";import"./Text-fWyIcJ8J.js";import"./ZIndexLayer-BUugYgxK.js";import"./Label-jUeoTtnK.js";import"./types-BJSyXHC3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CKgIBWNo.js";import"./Rectangle-C_Ypj2KO.js";import"./useAnimationId-CuQ2xbby.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CHHJ7zd6.js";import"./tooltipContext-Bvdta87j.js";import"./ErrorBarContext-JFTRC5eo.js";import"./activeStyles-ClpXEgh1.js";import"./SetGraphicalItem-C3mOrhy9.js";import"./getZIndexFromUnknown-TIggCPUs.js";import"./useEffectiveDataKey-l7mRhUz5.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
