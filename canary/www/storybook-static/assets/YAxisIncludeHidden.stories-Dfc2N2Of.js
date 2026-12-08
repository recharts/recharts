import{r as f,R as e}from"./iframe-B9m2Iz7A.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CZCYkdZL.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-FvTaWOHa.js";import{C as k}from"./ComposedChart-CS9sksx6.js";import{X as K}from"./XAxis-DHnFj2y3.js";import{L as v}from"./Legend-NMKgHX9T.js";import{B as a}from"./Bar-4KOxQIkx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BDvvGxIx.js";import"./get-DleaNqK5.js";import"./Label-Bxc6jaDQ.js";import"./Text-qotCEX6s.js";import"./ZIndexLayer-DAyIWMeP.js";import"./index-bQKS3wQi.js";import"./index-g2AztlRL.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C47qH3gO.js";import"./redux-toolkit.esm-Wrs5NIoK.js";import"./axisSelectors-H5phqgna.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DXyh77bs.js";import"./Layer-B2dydQU4.js";import"./types-Ch8LlB0o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-NtNct4c1.js";import"./index-B0-wO70p.js";import"./index-DOBQCFAu.js";import"./RechartsWrapper-BjxGvtn_.js";import"./index-B-xpGHNj.js";import"./fillDefinitions-lSV3dAwh.js";import"./CartesianChart-DEmm_dBl.js";import"./chartDataContext-Z54YJtwd.js";import"./CategoricalChart--Ix8CiH-.js";import"./Symbols-BrjeQde4.js";import"./symbol-46650KDy.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-C5Mrx4-O.js";import"./Rectangle-0luha0lh.js";import"./useAnimationId-BX8efTy9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-QxUZZH1N.js";import"./tooltipContext-Ctpljqg1.js";import"./ErrorBarContext-mSesIbVW.js";import"./activeStyles-DHVO37BV.js";import"./SetGraphicalItem-BevHar7t.js";import"./getZIndexFromUnknown-DINjARGP.js";import"./useEffectiveDataKey-fZjEMFyq.js";import"./useZoomAwareAnimation-D-BPdXGE.js";import"./omit-eUmhVroZ.js";import"./isArguments-CkKDNr1L.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
