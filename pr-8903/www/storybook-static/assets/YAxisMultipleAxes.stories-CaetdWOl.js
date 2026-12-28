import{R as t}from"./iframe-CUSbe4ub.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-0k1mqaAB.js";import{R as l}from"./zIndexSlice-CmOK1ko4.js";import{C as x}from"./ComposedChart-jbsJAa57.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DP1fEYyG.js";import{L as a}from"./Line-DEwTGCXf.js";import{X as c}from"./XAxis-DEcKYjCp.js";import{T as g}from"./Tooltip-CWeaoZQw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./Label-BYo66Wkp.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-EGRatTMn.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-Uo9hPPmG.js";import"./index-CYodIYeE.js";import"./axisSelectors-THeD19Vk.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./Layer-i2wq7CbD.js";import"./types-Dkq0YXSG.js";import"./getTicks-B8mudKBU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Baj-kcT7.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./CartesianChart-DtYXhfla.js";import"./chartDataContext-JTrCRj9k.js";import"./CategoricalChart-BQicrq7H.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CH2Av9ck.js";import"./Rectangle-BYp3zzqw.js";import"./useAnimationId-U0Eh2UHC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-okd4JAEZ.js";import"./tooltipContext-BRRf2XFn.js";import"./ErrorBarContext-CdvvzSTr.js";import"./activeRowSelectors-DUDDJ3D0.js";import"./activeStyles-CKBp_SfU.js";import"./SetGraphicalItem-D_ehySEa.js";import"./getZIndexFromUnknown-CRfdrRR7.js";import"./useEffectiveDataKey-2rKIU0tz.js";import"./Curve-C-mXbnPL.js";import"./step-Dryr6jsZ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-pA97X0W1.js";import"./Dot-BEIqwK89.js";import"./Symbols-x3wmQgkY.js";import"./symbol-Dfs3s4iK.js";import"./useIsDotOffScreen-BsA6VaCc.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Ed2HmkZN.js";import"./Sector-bEYsH3Ci.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
