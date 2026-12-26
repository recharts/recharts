import{r as f,R as e}from"./iframe-DDnBJdyt.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CigkocWU.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BZafZpXO.js";import{C as k}from"./ComposedChart-DXeL4ArX.js";import{X as K}from"./XAxis-B_7tPDxR.js";import{L as v}from"./Legend-C5Wwmw1_.js";import{B as a}from"./Bar-BXDJ1w5T.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Db3tlTJ7.js";import"./get-DkFe6FfX.js";import"./Label-kZlu69Pg.js";import"./Text-zIzAReTy.js";import"./ZIndexLayer-BAsnRyH1.js";import"./index-DDeHtpXL.js";import"./index-C4SwMi78.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-E5k9Tjjd.js";import"./redux-toolkit.esm-Cmq3eQcD.js";import"./axisSelectors-B913dJTT.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-YnbFD78E.js";import"./tags-1ets24TJ.js";import"./Layer-DjeBJfUH.js";import"./types-Dti_dhAI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B8M8u-2J.js";import"./index-D5AeoFKi.js";import"./index-i_9K6O37.js";import"./RechartsWrapper-CD4HEhsw.js";import"./index-D8HuYC4Z.js";import"./fillDefinitions-C8--sTLV.js";import"./CartesianChart-BeIs-PiH.js";import"./chartDataContext-B1Lz6mnZ.js";import"./CategoricalChart-DIiZQpWY.js";import"./Symbols-D_--MT1G.js";import"./symbol-tAB85LL4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D-_hT1Xz.js";import"./Rectangle-CBuf10sL.js";import"./useAnimationId-YR0IGV1q.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CDIG-M-7.js";import"./tooltipContext-vSnYrduE.js";import"./ErrorBarContext-D-XQJj9A.js";import"./activeStyles-CGSV1-_s.js";import"./SetGraphicalItem-95iwNE9T.js";import"./getZIndexFromUnknown-CQN5YI5t.js";import"./useEffectiveDataKey-CgW-z5IC.js";const Ee={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},be=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,be as __namedExportsOrder,Ee as default};
