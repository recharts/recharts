import{R as t}from"./iframe-DJbhjPvq.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Cw9xebq3.js";import{R as l}from"./zIndexSlice-CFrAguTh.js";import{C as x}from"./ComposedChart-CEAglfPK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B7l4k2nz.js";import{L as a}from"./Line-HZx4xG67.js";import{X as c}from"./XAxis-CxRo1I_2.js";import{T as g}from"./Tooltip-Ckwjnz5O.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcZ_95qM.js";import"./get-DkFe6FfX.js";import"./Label-DEqc5ZgL.js";import"./Text-Gf2dcKTK.js";import"./ZIndexLayer-0mnm_idR.js";import"./index-DgBQ0NU4.js";import"./index-D5Sk5MgU.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-By60vb6z.js";import"./redux-toolkit.esm-DUNsbCnr.js";import"./zoomAnimationRegistry-BcWHfz9H.js";import"./renderedTicksSlice-C_au7PX5.js";import"./index-CKNFr0BT.js";import"./index-BT3NaH8h.js";import"./axisSelectors-OQZrqNTN.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-B3nENN_s.js";import"./tags-1ets24TJ.js";import"./Layer-DAZ7KzAZ.js";import"./types-beW9__6A.js";import"./getTicks-Cl0ZJQZo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-D1x_j8ZY.js";import"./index-DJtEKyra.js";import"./fillDefinitions-mQtGZLpx.js";import"./CartesianChart-Cb5HN5F4.js";import"./chartDataContext-KTjdwb23.js";import"./CategoricalChart-Bs2cAgtr.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BQkbalEF.js";import"./Rectangle-DptOoUtR.js";import"./useAnimationId-uaNdQCag.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D2ND4Wq8.js";import"./tooltipContext-Drn64Qw2.js";import"./ErrorBarContext-CaWe7WO7.js";import"./activeRowSelectors-7FrH5-cB.js";import"./activeStyles-BtohoqKr.js";import"./SetGraphicalItem-DRQgmBm7.js";import"./getZIndexFromUnknown-CS4kXmtL.js";import"./useEffectiveDataKey-CMJJ0yUW.js";import"./Curve-DACTxFJZ.js";import"./step-CofvfgXS.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Byy0apiy.js";import"./Dot-BoJbWOdN.js";import"./Symbols-r4t_PFjo.js";import"./symbol-DglkOnBc.js";import"./useIsDotOffScreen-CcITsn56.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-XuCHjRcE.js";import"./Sector-BDMnF3Nz.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
