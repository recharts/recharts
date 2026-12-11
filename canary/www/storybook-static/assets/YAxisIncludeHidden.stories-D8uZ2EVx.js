import{r as f,R as e}from"./iframe-ZTG7ap6n.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CJGq3p4M.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BssF6Gob.js";import{C as k}from"./ComposedChart-qjHcsaec.js";import{X as K}from"./XAxis-B4AFT88x.js";import{L as v}from"./Legend-Clnt71UZ.js";import{B as a}from"./Bar-D2HCdp0k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JYWrMGEv.js";import"./get-DkFe6FfX.js";import"./Label-CB9Rl9MT.js";import"./Text-CG0LXfsh.js";import"./ZIndexLayer-DGzcFmx5.js";import"./index-DLufCLUO.js";import"./index-CEAUz9EW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BYGASpwF.js";import"./redux-toolkit.esm-RZJtF3TN.js";import"./axisSelectors-BN_YjZJc.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DOYTs9_U.js";import"./tags-1ets24TJ.js";import"./Layer-hwCODUu4.js";import"./types-TnVxg3ou.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CTmc1A8J.js";import"./index-BA6iOq-6.js";import"./index-CdzbMHYg.js";import"./RechartsWrapper-CCyE-Kce.js";import"./index-CK8RYgqQ.js";import"./fillDefinitions-hRAMu3Kw.js";import"./CartesianChart-vv4_9jbw.js";import"./chartDataContext-DQr541se.js";import"./CategoricalChart-CVjMb7Bk.js";import"./Symbols-MHhATWkf.js";import"./symbol-DssWsUDU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B80Jugb1.js";import"./Rectangle-BIefUUgC.js";import"./useAnimationId-CdBnyWtP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DZMg2xLd.js";import"./tooltipContext-DbL8mrGd.js";import"./ErrorBarContext-CAPKajp4.js";import"./activeStyles-CPT5cIRD.js";import"./SetGraphicalItem-CBkNWGyy.js";import"./getZIndexFromUnknown-BDvPH2tP.js";import"./useEffectiveDataKey-CHp3vEbs.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
