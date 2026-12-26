import{r as f,R as e}from"./iframe-Dgn5DCJH.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ZWcbrHis.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-QqS8Z36Y.js";import{C as k}from"./ComposedChart-FE6ZpSHp.js";import{X as K}from"./XAxis-CfRLXq_w.js";import{L as v}from"./Legend-C4yIWY8I.js";import{B as a}from"./Bar-BU48mmo2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeXaPGxs.js";import"./get-DkFe6FfX.js";import"./Label-Cmtn2BVM.js";import"./Text-CMQp06--.js";import"./ZIndexLayer-ByUQiM3v.js";import"./index-CqO9CyqD.js";import"./index-DTNA8n4w.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C7bpG1p9.js";import"./redux-toolkit.esm-C7nXmpXI.js";import"./axisSelectors-B9bhl8ee.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BhlMQfNl.js";import"./tags-1ets24TJ.js";import"./Layer-CZaJJLMf.js";import"./types-BOPncRt_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-IsYz7uTL.js";import"./index-CJ66e0tx.js";import"./index-Dac3IUzf.js";import"./RechartsWrapper-CEkfW5RD.js";import"./index-Ce3lO8U-.js";import"./fillDefinitions-CHnWZbRz.js";import"./CartesianChart-B85Ek9nY.js";import"./chartDataContext-D2GTyuwe.js";import"./CategoricalChart-Cuyj_b8v.js";import"./Symbols-BtHEm_In.js";import"./symbol-CYjg7WF2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CpiJPW2R.js";import"./Rectangle-eCEJdfFx.js";import"./useAnimationId-B6YM9eS-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BXoyLVpv.js";import"./tooltipContext-n4QFSl9W.js";import"./ErrorBarContext-BQT3zfSk.js";import"./activeRowSelectors-BbF7jZGo.js";import"./activeStyles-BybyUknK.js";import"./SetGraphicalItem-BAic15dH.js";import"./getZIndexFromUnknown-COth9hvt.js";import"./useEffectiveDataKey-Cv0VucTn.js";import"./zoomAnimationRegistry-DB7n3xZ3.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
