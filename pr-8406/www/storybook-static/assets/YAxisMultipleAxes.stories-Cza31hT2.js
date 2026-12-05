import{R as t}from"./iframe-CKzpIcaA.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Q81Vk6Q4.js";import{R as l}from"./zIndexSlice-BFFvrBEM.js";import{C as x}from"./ComposedChart-CpbhPNgD.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B0q5Q20t.js";import{L as a}from"./Line-C1puzY8A.js";import{X as c}from"./XAxis-CM15sz2l.js";import{T as g}from"./Tooltip-Cm2qYTwc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C80Vs8Qx.js";import"./get-cmkoey9f.js";import"./Label-jDe5xnIx.js";import"./Text-FNxvR9n-.js";import"./ZIndexLayer-xJ_rTZjk.js";import"./index-BZHCDgPF.js";import"./index-C6IfummJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D2dMCdvi.js";import"./redux-toolkit.esm-BteBST18.js";import"./axisSelectors-4uuCgAHd.js";import"./diverging-B9zk4HP5.js";import"./CartesianAxis-2qrL6_3C.js";import"./Layer-BrjAzaMC.js";import"./types-Du8LyIVi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C4Kq3qDt.js";import"./index-c2HGr-uU.js";import"./index-DSrXLYXD.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Bta207QB.js";import"./index-SnkriB8B.js";import"./fillDefinitions-DfGtLTtT.js";import"./CartesianChart-CVyQCBLw.js";import"./chartDataContext-B6E4yQd8.js";import"./CategoricalChart-Ccv8h0HF.js";import"./dataEntryStyles-CnrOLu9_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C-HNPEyi.js";import"./useAnimationId-CSsyanRF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CzjgSYrX.js";import"./tooltipContext-Bg0HclZT.js";import"./ErrorBarContext-DTPM2tkl.js";import"./activeStyles-Dd1FTbNU.js";import"./SetGraphicalItem-CxHAAqFH.js";import"./getZIndexFromUnknown-VSRViWcR.js";import"./useEffectiveDataKey-opxeNu_m.js";import"./useZoomAwareAnimation-DnGGN54g.js";import"./omit-DBayh2lo.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DtvhZ3gq.js";import"./Curve-BXsRFBMP.js";import"./step-AkxXsWGC.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Cu7yE7ke.js";import"./Dot-8YBRLO2M.js";import"./Symbols-urKgSk_C.js";import"./symbol-B1_mjVY4.js";import"./getUniqPayload-CWleXd-1.js";import"./uniqBy-Djmc-4Kz.js";import"./iteratee-BZtvES_T.js";import"./Cross-CEPkBPq_.js";import"./Sector-QXP-Y03A.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
