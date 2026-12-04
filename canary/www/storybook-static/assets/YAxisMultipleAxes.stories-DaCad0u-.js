import{R as t}from"./iframe-CFz3XxIi.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-C9Fqw8X3.js";import{R as l}from"./zIndexSlice-DcOdJCFF.js";import{C as x}from"./ComposedChart-DO9J_7b4.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-VEkCm8vn.js";import{L as a}from"./Line-flMhfv3_.js";import{X as c}from"./XAxis-DKhWbPq2.js";import{T as g}from"./Tooltip-BNioBCNv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DignaPzi.js";import"./get-cmkoey9f.js";import"./Label-DNX4UgvP.js";import"./Text-Cy2aVMR_.js";import"./ZIndexLayer-S5FQWUTI.js";import"./index-mgJbNfuc.js";import"./index-BnbZfij5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DhGKSWJp.js";import"./redux-toolkit.esm-Xi5HZpkf.js";import"./axisSelectors-DvDNH-p_.js";import"./diverging-Dyg3k455.js";import"./CartesianAxis-BpdNZYSI.js";import"./Layer-DX2_EdRe.js";import"./types-B9Aji4Dh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DGtTVD_8.js";import"./index-C3v2LBYD.js";import"./index-DmWqShtL.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-uxOT7Fu9.js";import"./index-F4vUHq70.js";import"./fillDefinitions-BqeGUzQu.js";import"./CartesianChart-D6U18emK.js";import"./chartDataContext-C8jA4_nw.js";import"./CategoricalChart-DfHUms9A.js";import"./dataEntryStyles-nQT_r8ZF.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DwYh5XH2.js";import"./useAnimationId-b8Uq6vh3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cj3Kf7Nl.js";import"./tooltipContext-F7pLaBtK.js";import"./ErrorBarContext-LaCUNn72.js";import"./activeStyles-e3AZqyGv.js";import"./SetGraphicalItem-Dxapk-En.js";import"./getZIndexFromUnknown-DTnqs0pQ.js";import"./useEffectiveDataKey-Ds7Kq1Ok.js";import"./useZoomAwareAnimation-CMVkx_ne.js";import"./omit-CYbKHoLb.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-D1VdBoYM.js";import"./Curve-CLn2ebgz.js";import"./step-9iU2A5CZ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-a5sFZbQW.js";import"./Dot-gxUASLNJ.js";import"./Symbols-CQc3xfHC.js";import"./symbol-CPLY1qtz.js";import"./getUniqPayload-Cd_U0SKp.js";import"./uniqBy-c2fIummw.js";import"./iteratee-EuBtGVgq.js";import"./Cross-BG17ScaL.js";import"./Sector-D9V2vhdo.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
