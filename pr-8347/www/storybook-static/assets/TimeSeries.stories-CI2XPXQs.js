import{R as e}from"./iframe-CekOcZP8.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-C5CS1NuP.js";import{R as h}from"./zIndexSlice-D9D_2f1H.js";import{C as g}from"./ComposedChart-CaObx2jT.js";import{L as x}from"./Line-eiI3qi71.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-N350MAYW.js";import{T as V}from"./Tooltip-CeWWqb-g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWrW-IRs.js";import"./get-CjriyByo.js";import"./CartesianAxis-CFMn2lZW.js";import"./Layer-PDtSLnFK.js";import"./Text-BOHXrhQr.js";import"./ZIndexLayer-CgM6rRUd.js";import"./index-BnJu_FZR.js";import"./index-DRL4FF5f.js";import"./Label-BmTAxpyZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CsWqGWux.js";import"./redux-toolkit.esm-DAzy1m0j.js";import"./types-X6qrT8wD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CQQ6Sl1d.js";import"./index-C_J9lpAY.js";import"./index-DFBTtEvb.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-Dpes7NFA.js";import"./RechartsWrapper-CYo7cc0c.js";import"./index-BZ524oJn.js";import"./fillDefinitions-BCoQODNk.js";import"./CartesianChart-DC_hr9Ab.js";import"./chartDataContext--dr-CedO.js";import"./CategoricalChart-CdtHMHjF.js";import"./getRadiusAndStrokeWidthFromDot-COGSt_lK.js";import"./Curve-fVB44drC.js";import"./step-CBsbh9FK.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DqW4y9oC.js";import"./ActivePoints-DE_TnaIL.js";import"./Dot-CQPzaVIj.js";import"./activeStyles-ByLiOl-h.js";import"./useAnimationId-D18zbABa.js";import"./Symbols-CZKmLKBW.js";import"./symbol-Hd65rckC.js";import"./ErrorBarContext-F4EKKA2E.js";import"./SetGraphicalItem-BYVfRKVy.js";import"./ActiveShapeUtils-DWo3C2PV.js";import"./useEffectiveDataKey-8c3N2H-e.js";import"./getUniqPayload-lzeI0ngW.js";import"./uniqBy-WHSN9AFR.js";import"./iteratee-s_O913z_.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DIJEhyRQ.js";import"./Rectangle-B_WG0n20.js";import"./util-Dxo8gN5i.js";import"./Sector-BTKP3vtq.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
