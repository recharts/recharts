import{r as f,R as e}from"./iframe-BQuQf-_C.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-sbX1BeZL.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-ChFLwOWW.js";import{C as k}from"./ComposedChart-tznHaHnt.js";import{X as K}from"./XAxis-TXrzrFHX.js";import{L as v}from"./Legend-Cq079Jej.js";import{B as a}from"./Bar-DEjc3Tkt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CD9cqm4f.js";import"./get-DkFe6FfX.js";import"./Label-JYcbHtfC.js";import"./Text-JqyC4B9c.js";import"./ZIndexLayer-CeMqIXzM.js";import"./index-BBuamjEv.js";import"./index-B3AqEf65.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BTzcG8Zo.js";import"./redux-toolkit.esm-D-dIouTB.js";import"./axisSelectors-dt6vU28N.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BN7JVP-7.js";import"./tags-1ets24TJ.js";import"./Layer-CQPvILty.js";import"./types-RBiYJc71.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CMJWSazh.js";import"./index-BxBqtnHC.js";import"./index-kLMD1fWd.js";import"./RechartsWrapper-CkWuNeSQ.js";import"./index-DuFR1qMU.js";import"./fillDefinitions-_VNbgx2b.js";import"./CartesianChart-D9nUfS4V.js";import"./chartDataContext-BOojKRQS.js";import"./CategoricalChart-olnCsR4b.js";import"./Symbols-rMxVZ9BG.js";import"./symbol--gRScv8Z.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DH6C5Zp8.js";import"./Rectangle-DU9rpoKk.js";import"./useAnimationId-DfcOQyMU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CgvgwgL3.js";import"./tooltipContext-CENQNkdN.js";import"./ErrorBarContext-BjZgATn7.js";import"./activeStyles-DQop2Xsr.js";import"./SetGraphicalItem-UdljUljB.js";import"./getZIndexFromUnknown-Chd9cf-k.js";import"./useEffectiveDataKey-CdG7Pfmp.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
