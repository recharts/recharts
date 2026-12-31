import{R as t}from"./iframe-Bow5URDp.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bg7UY89T.js";import{R as l}from"./zIndexSlice-4LtEBL3G.js";import{C as x}from"./ComposedChart-Bx_7FYy5.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BCaCBk9n.js";import{L as a}from"./Line-Djsm_MnY.js";import{X as c}from"./XAxis-p52gaetf.js";import{T as g}from"./Tooltip-CmkSv45z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Opb9jdW2.js";import"./get-DkFe6FfX.js";import"./Label-iWtLBzh8.js";import"./Text-CQXbbK7g.js";import"./ZIndexLayer-B__Yo06c.js";import"./index-CBRkud_o.js";import"./index-BXc8X2xP.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-G0s3x76o.js";import"./redux-toolkit.esm-AYy3LSko.js";import"./zoomAnimationRegistry-DNVT_S_f.js";import"./renderedTicksSlice-DxGJelBB.js";import"./index-xLH10JPE.js";import"./index-DrTZG2Lp.js";import"./axisSelectors-GhFqvxCH.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-COgq7PRg.js";import"./tags-1ets24TJ.js";import"./Layer-b_A2lUDj.js";import"./types-B-zyuK0O.js";import"./getTicks-BTRSiWZT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CxTpru01.js";import"./index-BTD9yWSb.js";import"./fillDefinitions-aX1GEwqr.js";import"./CartesianChart-FdqIztZG.js";import"./chartDataContext-kdnKOsIq.js";import"./CategoricalChart-gsKXuRHX.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DkRB6ob1.js";import"./Rectangle-xkXJdxO3.js";import"./useAnimationId-CiHz7TpG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C9DHHh8u.js";import"./tooltipContext-DOCRICWG.js";import"./ErrorBarContext-CTxNIblY.js";import"./activeRowSelectors-DM0fTjGM.js";import"./activeStyles-CL6yLh77.js";import"./SetGraphicalItem-Dko9zOoL.js";import"./getZIndexFromUnknown-DtCeKhji.js";import"./useEffectiveDataKey-CMTcyPXo.js";import"./combineBarPosition-BRkXr8KL.js";import"./Curve-DI8OE1dR.js";import"./step-D9p56-6E.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bd906jlr.js";import"./Dot-CkCLzXFD.js";import"./Symbols-D5fAjuXq.js";import"./symbol-CVD5Na8X.js";import"./useIsDotOffScreen-DJLqHkt5.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Co8VU3Yv.js";import"./Sector-HZorTiRn.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
