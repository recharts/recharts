import{r as i,R as e}from"./iframe-DJbhjPvq.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BGMF6UN7.js";import{R as C}from"./zIndexSlice-CFrAguTh.js";import{L as s}from"./Line-HZx4xG67.js";import{X as p}from"./XAxis-CxRo1I_2.js";import{T as c}from"./Tooltip-Ckwjnz5O.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D1x_j8ZY.js";import"./resolveDefaultProps-DcZ_95qM.js";import"./get-DkFe6FfX.js";import"./axisSelectors-OQZrqNTN.js";import"./redux-toolkit.esm-DUNsbCnr.js";import"./index-DgBQ0NU4.js";import"./index-D5Sk5MgU.js";import"./viewport-By60vb6z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CKNFr0BT.js";import"./index-BT3NaH8h.js";import"./renderedTicksSlice-C_au7PX5.js";import"./index-DJtEKyra.js";import"./fillDefinitions-mQtGZLpx.js";import"./CartesianChart-Cb5HN5F4.js";import"./chartDataContext-KTjdwb23.js";import"./CategoricalChart-Bs2cAgtr.js";import"./once-Cymp7K-m.js";import"./Layer-DAZ7KzAZ.js";import"./Curve-DACTxFJZ.js";import"./types-beW9__6A.js";import"./step-CofvfgXS.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BcWHfz9H.js";import"./useAnimationId-uaNdQCag.js";import"./dataEntryStyles-BQkbalEF.js";import"./Label-DEqc5ZgL.js";import"./Text-Gf2dcKTK.js";import"./ZIndexLayer-0mnm_idR.js";import"./ActivePoints-Byy0apiy.js";import"./Dot-BoJbWOdN.js";import"./Symbols-r4t_PFjo.js";import"./symbol-DglkOnBc.js";import"./activeStyles-BtohoqKr.js";import"./ErrorBarContext-CaWe7WO7.js";import"./SetGraphicalItem-DRQgmBm7.js";import"./useIsDotOffScreen-CcITsn56.js";import"./ActiveShapeUtils-D2ND4Wq8.js";import"./useEffectiveDataKey-CMJJ0yUW.js";import"./CartesianAxis-B3nENN_s.js";import"./tags-1ets24TJ.js";import"./getTicks-Cl0ZJQZo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-XuCHjRcE.js";import"./Rectangle-DptOoUtR.js";import"./util-Dxo8gN5i.js";import"./Sector-BDMnF3Nz.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const [isHovered, setIsHovered] = useState(false);
    const onMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, [setIsHovered]);
    const onMouseLeave = useCallback(() => {
      setIsHovered(false);
    }, [setIsHovered]);
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart {...args}>
          <Line onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} dataKey="uv" strokeWidth={isHovered ? 8 : 4} animationDuration={5000} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,v,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div>
        <LineChart {...args} id="BookOne" className="BookOne">
          <Line isAnimationActive={false} name="BookOne" type="monotone" dataKey="uv" stroke="#111" />
          <XAxis dataKey="name" />
          <Tooltip active />
        </LineChart>
        <LineChart {...args} id="BookTwo" className="BookTwo">
          <Line isAnimationActive={false} name="BookTwo" type="monotone" dataKey="uv" stroke="#ff7300" />
          <XAxis dataKey="name" />
          <Tooltip />
        </LineChart>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData,
    syncId: 'example-syncId',
    width: 400,
    height: 400
  }
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Oe as __namedExportsOrder,Ke as default};
