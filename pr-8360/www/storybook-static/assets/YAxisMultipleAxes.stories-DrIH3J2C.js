import{R as t}from"./iframe-YO__gFVG.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Du29HPWx.js";import{R as l}from"./zIndexSlice-Cf9o9RAU.js";import{C as x}from"./ComposedChart-BCg6gsNZ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-fDAJXCCM.js";import{L as a}from"./Line-BNA13sWn.js";import{X as c}from"./XAxis-DwN_bcXv.js";import{T as g}from"./Tooltip-BDAbQPgi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClaMuBpj.js";import"./get-CjriyByo.js";import"./Label-DplVvtsd.js";import"./Text-BD2HJFbk.js";import"./ZIndexLayer-BdYpuVK7.js";import"./index-DD0anKWK.js";import"./index-TwnMK0gz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C-Q1yNoD.js";import"./redux-toolkit.esm-Bvw5gtqz.js";import"./axisSelectors-Cc8JJNDw.js";import"./diverging-D_xLVi33.js";import"./CartesianAxis-B47BEavE.js";import"./Layer-Dk1VAaha.js";import"./types-uFHLFRBi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DEevquxd.js";import"./index-BzyuUfxA.js";import"./index-BlnV6Iw4.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DUYR-BE2.js";import"./index-BnvLAkiZ.js";import"./fillDefinitions-CTfJjxO_.js";import"./CartesianChart-BGnhN9MA.js";import"./chartDataContext-D66cWnFo.js";import"./CategoricalChart-MFZ5Dl1v.js";import"./dataEntryStyles-BIG_wKsG.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DTbbYHiH.js";import"./useAnimationId-CpHsVcYn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-O8tfyViN.js";import"./tooltipContext-BtdLIXzg.js";import"./ErrorBarContext-Ds-O_y7c.js";import"./activeStyles-BaMV93K9.js";import"./SetGraphicalItem-E9ZmCwq_.js";import"./getZIndexFromUnknown-DFkiidoz.js";import"./useEffectiveDataKey-DHKbT2hg.js";import"./omit-B5G1OfNn.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-W0S5wHqz.js";import"./Curve-BZXDVOsg.js";import"./step-B9RlbKJ5.js";import"./path-BBMZd4YL.js";import"./ActivePoints-1YkbvJOl.js";import"./Dot-C1C3rgwZ.js";import"./Symbols-BwidfYja.js";import"./symbol-DB6vk-1F.js";import"./getUniqPayload-DJJt_qth.js";import"./uniqBy-C3ijKLRD.js";import"./iteratee-DT4jw7BT.js";import"./Cross-Cs2hzkXJ.js";import"./Sector-CW7BQHUw.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
