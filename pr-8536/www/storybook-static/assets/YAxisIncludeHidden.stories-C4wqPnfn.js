import{r as f,R as e}from"./iframe-C39XAXSE.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BmfClZ49.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-KZTZgzUz.js";import{C as k}from"./ComposedChart-D_t0e0e1.js";import{X as K}from"./XAxis-DDh-SPN7.js";import{L as v}from"./Legend-DUngly6z.js";import{B as a}from"./Bar-CdTJRKDO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_OHKrjC.js";import"./get-DleaNqK5.js";import"./Label-DEoliWcL.js";import"./Text-DIiegtv2.js";import"./ZIndexLayer-DbFSY22B.js";import"./index-DkdV1SA8.js";import"./index-E67Nn2U5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BVry1cFe.js";import"./redux-toolkit.esm-B7gXil2i.js";import"./axisSelectors-BP2sgXgi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BNWFL4KL.js";import"./Layer-CnL6sJpH.js";import"./types-D0t4ShoG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bals52Nd.js";import"./index-C8p-dO9Y.js";import"./index-DkzdllN7.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-B9qS9PVQ.js";import"./index-W9EzK7UD.js";import"./fillDefinitions-TbCoCAeC.js";import"./CartesianChart-CPymeKzW.js";import"./chartDataContext-DTofVs67.js";import"./CategoricalChart-DYB4t47V.js";import"./Symbols-Bw7TzcLW.js";import"./symbol-Bdcw3aZv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-C31z5gfd.js";import"./Rectangle-B1_qqL0_.js";import"./useAnimationId-DU3K70Kk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dh55jj7y.js";import"./tooltipContext-BQhoe7sc.js";import"./ErrorBarContext-C6kH1z1i.js";import"./activeStyles-CBZf9DuR.js";import"./SetGraphicalItem-DsixadOi.js";import"./getZIndexFromUnknown-DXm675eH.js";import"./useEffectiveDataKey-mgen9lvF.js";import"./omit-Bbgti1Uv.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
