import{R as t}from"./iframe-Dgn5DCJH.js";import{g as c}from"./utils-ePvtT4un.js";import{S as a}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-DuXB0BBF.js";import{R as g}from"./zIndexSlice-QqS8Z36Y.js";import{X as S}from"./XAxis-CfRLXq_w.js";import{Y as h}from"./YAxis-ZWcbrHis.js";import{S as A}from"./Scatter-BqyJ4oBv.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CEkfW5RD.js";import"./resolveDefaultProps-BeXaPGxs.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B9bhl8ee.js";import"./redux-toolkit.esm-C7nXmpXI.js";import"./index-CqO9CyqD.js";import"./index-DTNA8n4w.js";import"./polarAxisSelectors-C7bpG1p9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJ66e0tx.js";import"./index-Dac3IUzf.js";import"./renderedTicksSlice-IsYz7uTL.js";import"./index-Ce3lO8U-.js";import"./fillDefinitions-CHnWZbRz.js";import"./CartesianChart-B85Ek9nY.js";import"./chartDataContext-D2GTyuwe.js";import"./CategoricalChart-Cuyj_b8v.js";import"./CartesianAxis-BhlMQfNl.js";import"./tags-1ets24TJ.js";import"./Layer-CZaJJLMf.js";import"./Text-CMQp06--.js";import"./ZIndexLayer-ByUQiM3v.js";import"./Label-Cmtn2BVM.js";import"./types-BOPncRt_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CpiJPW2R.js";import"./tooltipContext-n4QFSl9W.js";import"./Curve-CCiI2tFT.js";import"./step-D3w8or4a.js";import"./path-BBMZd4YL.js";import"./Symbols-BtHEm_In.js";import"./symbol-CYjg7WF2.js";import"./ActiveShapeUtils-BXoyLVpv.js";import"./ErrorBarContext-BQT3zfSk.js";import"./activeRowSelectors-BbF7jZGo.js";import"./activeStyles-BybyUknK.js";import"./useAnimationId-B6YM9eS-.js";import"./SetGraphicalItem-BAic15dH.js";import"./useEffectiveDataKey-Cv0VucTn.js";import"./zoomAnimationRegistry-DB7n3xZ3.js";const ht={argTypes:a,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(a),data:d,margin:{top:0,right:0,bottom:0,left:0}}},At=["API"];var o,e,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const {
      data,
      ...rest
    } = args;
    return <ResponsiveContainer width="100%" height={400}>
        <ScatterChart {...rest}>
          <XAxis dataKey="x" />
          <YAxis dataKey="y" />
          <Scatter data={data} />
        </ScatterChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(ScatterChartArgs),
    data: coordinateData,
    margin: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  }
}`,...(m=(e=r.parameters)==null?void 0:e.docs)==null?void 0:m.source}}};export{r as API,At as __namedExportsOrder,ht as default};
